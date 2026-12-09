export const contactLimits = { name: 120, email: 254, company: 160, message: 4000 };

const availableFields = Object.keys(contactLimits);
const mailboxPattern = /^[a-z0-9!#$%&'*+\-/=?^_`{|}~]+(?:\.[a-z0-9!#$%&'*+\-/=?^_`{|}~]+)*$/i;
const domainPattern = /^[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?$/u;

function validEmail(email) {
  const [mailbox, domain, extra] = email.split('@');
  if (extra !== undefined || !domain || mailbox.length > 64 || !mailboxPattern.test(mailbox)) return false;
  const labels = domain.split('.');
  return labels.length > 1 && labels.at(-1).length >= 2 && labels.every((label) => domainPattern.test(label));
}

export function validateContact(input) {
  const fields = {};
  const value = {};

  for (const key of availableFields) {
    const raw = input?.[key];
    value[key] = typeof raw === 'string' ? raw.trim() : '';
    if ((raw !== undefined && typeof raw !== 'string') || value[key].length > contactLimits[key]) {
      fields[key] = 'invalid';
    } else if (key !== 'company' && !value[key]) {
      fields[key] = 'required';
    } else if (key === 'email' && !validEmail(value[key])) {
      fields[key] = 'invalid';
    }
  }
  return { value, fields };
}
