import { createHash } from 'node:crypto';
import { isIP } from 'node:net';
import { validateContact } from './contact-validation.mjs';

const limits = {
  bodyBytes: 32 * 1024,
  window: 10 * 60 * 1000,
  attempts: 6,
  clients: 5000
};

function response(status, extra = {}, headers = {}) {
  return Response.json({ ok: status >= 200 && status < 300, ...extra }, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers }
  });
}

async function readJson(request) {
  if (Number(request.headers.get('content-length')) > limits.bodyBytes) {
    return { oversized: true };
  }
  const reader = request.body?.getReader();
  if (!reader) return {};
  let bytes = 0;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let body = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limits.bodyBytes) {
        void reader.cancel().catch(() => {});
        return { oversized: true };
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    const data = JSON.parse(body);
    return data && typeof data === 'object' && !Array.isArray(data) ? { data } : {};
  } catch {
    return {};
  } finally {
    reader.releaseLock();
  }
}

function sameOrigin(request, trustedProxy) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const origin = request.headers.get('origin');
  if (!origin) return true; // Direct API clients still undergo validation and throttling.
  if (origin === new URL(request.url).origin) return true;
  if (!trustedProxy) return false;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  return origin === `https://${host}`;
}

function clientBucket(request, trustedProxy) {
  // On this Vercel deployment x-forwarded-for is set by the platform.
  const ip = trustedProxy ? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() : null;
  return ip && isIP(ip) ? createHash('sha256').update(ip).digest('hex') : 'unidentified';
}

/**
 * The rate limiter complements the honeypot. It is per running server instance
 * and does not replace a distributed edge limit. It keeps no raw IP addresses.
 */
export function createContactHandler({ send, from, to, trustedProxy = false, clock = Date.now }) {
  const buckets = new Map();

  function throttle(request) {
    const now = clock();
    const key = clientBucket(request, trustedProxy);
    let bucket = buckets.get(key);
    if (bucket?.until > now) {
      if (bucket.used >= limits.attempts) return Math.ceil((bucket.until - now) / 1000);
      bucket.used += 1;
      return 0;
    }
    if (buckets.size >= limits.clients) {
      for (const [candidate, entry] of buckets) {
        if (entry.until <= now) buckets.delete(candidate);
      }
      if (!buckets.has(key) && buckets.size >= limits.clients) return 60;
    }
    buckets.set(key, { until: now + limits.window, used: 1 });
    return 0;
  }

  return async function handle(request) {
    if (!sameOrigin(request, trustedProxy)) return response(403, { error: 'origin' });
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return response(415, { error: 'format' });
    }

    const { data, oversized } = await readJson(request);
    if (oversized) return response(413, { error: 'size' });
    if (!data) return response(400, { error: 'format' });
    if (typeof data.contact_confirm === 'string' && data.contact_confirm.trim()) return response(200);

    const { value: { name, email, company, message }, fields } = validateContact(data);
    if (Object.keys(fields).length) return response(422, { error: 'validation', fields });
    if (!send) return response(503, { error: 'unavailable' });

    const retryAfter = throttle(request);
    if (retryAfter) return response(429, { error: 'throttled' }, { 'Retry-After': String(retryAfter) });

    try {
      const result = await send({
        from,
        to,
        replyTo: email,
        subject: 'New inquiry — SETU Groups',
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\nMessage:\n${message}`
      });
      if (result?.error || !result?.data?.id) return response(502, { error: 'delivery' });
      return response(200);
    } catch {
      // Provider response bodies can include private message data; never log or return them.
      return response(502, { error: 'delivery' });
    }
  };
}
