import assert from 'node:assert/strict';
import test from 'node:test';
import { createContactHandler } from '../lib/contact-handler.mjs';
import { validateContact } from '../lib/contact-validation.mjs';

const site = 'https://www.setugroups.com';
const north = { name: 'Asha पटेल', email: 'test+qa@example.test', company: 'პარტნიორი', message: 'Надійний запит\nकृपया जवाब दें।' };

function setup(options = {}) {
  const received = [];
  const handler = createContactHandler({
    from: 'website@example.test',
    to: 'hello@example.test',
    send: async (message) => {
      received.push(message);
      return { data: { id: 'mail-1' }, error: null };
    },
    ...options
  });
  return { received, handler };
}
function request(data = north, headers = {}, asText = false) {
  return new Request(`${site}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: site, ...headers },
    body: asText ? data : JSON.stringify(data)
  });
}

test('accepts multilingual plain text, optional company, and plus-address email', async () => {
  const { handler, received } = setup();
  const response = await handler(request({ ...north, company: undefined, name: '   Asha पटेल   ' }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(received.length, 1);
  assert.equal(received[0].from, 'website@example.test');
  assert.equal(received[0].to, 'hello@example.test');
  assert.equal(received[0].replyTo, north.email);
  assert.match(received[0].text, /Name: Asha पटेल\n/);
  assert.match(received[0].text, /Надійний запит\nकृपया जवाब दें।/);
  assert.equal(received[0].html, undefined);
});

test('returns safe field errors for blank, malformed, overlong, and non-string inputs', async () => {
  const { handler, received } = setup();
  const response = await handler(request({ name: '   ', email: 'nope', company: { key: 'private' }, message: 'm'.repeat(4001) }));
  assert.equal(response.status, 422);
  assert.deepEqual(await response.json(), {
    ok: false,
    error: 'validation',
    fields: { name: 'required', email: 'invalid', company: 'invalid', message: 'invalid' }
  });
  assert.equal(received.length, 0);
  assert.deepEqual(validateContact({ ...north, email: ' user@მაგალითი.გე  ' }).fields, {});
  for (const email of ['me\u0000@example.test', 'me@example-.test', 'me..name@example.test', 'me@example.test\nBcc: me@example.test']) {
    assert.equal(validateContact({ ...north, email }).fields.email, 'invalid');
  }
});

test('rejects incorrect content type, malformed JSON, nonobject, large streams, and cross-site submits before provider', async () => {
  const { handler, received } = setup();
  assert.equal((await handler(request(north, { 'content-type': 'text/plain' }))).status, 415);
  assert.equal((await handler(request('{', {}, true))).status, 400);
  assert.equal((await handler(request(['list']))).status, 400);
  assert.equal((await handler(request({ ...north, message: '😀'.repeat(10000) }))).status, 413);
  assert.equal((await handler(request(north, { 'content-length': '40000' }))).status, 413);
  assert.equal((await handler(request(north, { origin: 'https://not-setugroups.example.test' }))).status, 403);
  assert.equal((await handler(request(north, { 'sec-fetch-site': 'cross-site' }))).status, 403);
  assert.equal(received.length, 0);
});

test('honeypot returns a generic result without sending or affecting visitor allotment', async () => {
  const { handler, received } = setup();
  for (let i = 0; i < 10; i++) {
    const response = await handler(request({ ...north, contact_confirm: 'filled' }));
    assert.deepEqual(await response.json(), { ok: true });
  }
  assert.equal(received.length, 0);
  assert.equal((await handler(request())).status, 200);
});

test('throttles repeated submissions per Vercel address within the window, sends retry header and resets later', async () => {
  let now = 0;
  const { handler, received } = setup({ clock: () => now, trustedProxy: true });
  const headers = { 'x-forwarded-for': '192.0.2.8' };
  for (let i = 0; i < 6; i++) assert.equal((await handler(request(north, headers))).status, 200);
  const throttled = await handler(request(north, headers));
  assert.equal(throttled.status, 429);
  assert.equal(throttled.headers.get('retry-after'), '600');
  assert.equal(received.length, 6);
  assert.equal((await handler(request(north, { 'x-forwarded-for': '192.0.2.9' }))).status, 200);
  now += 600000;
  assert.equal((await handler(request(north, headers))).status, 200);
});

test('never claims success without a configured, accepting provider', async () => {
  const missing = await setup({ send: null }).handler(request());
  assert.equal(missing.status, 503);
  assert.deepEqual(await missing.json(), { ok: false, error: 'unavailable' });
  const privateProviderFailure = { error: { message: 'private email test+qa@example.test' } };
  for (const send of [
    async () => privateProviderFailure,
    async () => { throw Error('secret body'); },
    async () => ({ data: null, error: null })
  ]) {
    const response = await setup({ send }).handler(request());
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { ok: false, error: 'delivery' });
  }
});

test('website origin can match Vercel’s forwarded production host', async () => {
  const { handler } = setup({ trustedProxy: true });
  const deployed = new Request('https://immutable-vercel-deployment.example.test/api/contact', {
    method: 'POST',
    headers: { origin: site, 'x-forwarded-host': new URL(site).host, 'content-type': 'application/json' },
    body: JSON.stringify(north)
  });
  assert.equal((await handler(deployed)).status, 200);
});
