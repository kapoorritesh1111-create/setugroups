import { Resend } from 'resend';
import { createContactHandler } from '../../../lib/contact-handler.mjs';

const formEnabled = process.env.CONTACT_FORM_ENABLED === 'true';
const resend = formEnabled && process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const handleContact = createContactHandler({
  send: resend ? (message) => resend.emails.send(message) : null,
  from: process.env.FROM_EMAIL || 'noreply@setugroups.com',
  to: process.env.TO_EMAIL || 'hello@setugroups.com',
  trustedProxy: process.env.VERCEL === '1'
});

export const runtime = 'nodejs';

export async function POST(request) {
  if (!formEnabled) return Response.json({ok:false,error:"Contact form disabled. Email hello@setugroups.com directly."},{status:410});
  return handleContact(request);
}
