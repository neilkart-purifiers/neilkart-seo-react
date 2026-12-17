// Turns a website form submission into a professional email and sends it through Resend.
// Runs on the server only (Vercel function in production, Vite dev middleware locally),
// so RESEND_API_KEY never reaches the browser.

const DEFAULT_TO = 'neilkart25@gmail.com';
const DEFAULT_FROM = 'NeilKart Website <onboarding@resend.dev>';
const BRAND_NAME = 'NeilKart';

// What each form is called in the email, and which fields it may carry (in display order).
export const SOURCES = {
  callback: { label: 'Request Callback', short: 'Callback request', fields: ['name', 'phone', 'email', 'message'] },
  contact: { label: 'Contact Page Form', short: 'Contact form message', fields: ['name', 'phone', 'email', 'message'] },
  enquiry: { label: 'Product Enquiry', short: 'Product enquiry', fields: ['product', 'model', 'name', 'phone', 'email', 'city', 'quantity', 'message'] },
  catalogue: { label: 'Catalogue Download', short: 'Catalogue download', fields: ['catalogue', 'name', 'phone', 'email'] },
};

const LABELS = {
  product: 'Product', model: 'Model', catalogue: 'Catalogue', name: 'Name', phone: 'Phone', email: 'Email',
  city: 'City', quantity: 'Quantity', message: 'Message',
};
const MAX = { message: 2000, page: 300, default: 200 };

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();

/** Validates a request body. Returns { error } or { source, data, page }. */
export function parseLead(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid request' };
  const source = SOURCES[body.source];
  if (!source) return { error: 'Unknown form' };
  const data = {};
  for (const f of source.fields) data[f] = clean(body[f], MAX[f] || MAX.default);
  if (!data.name) return { error: 'Name is required' };
  if (!/^\+?[\d\s()-]{7,20}$/.test(data.phone) || data.phone.replace(/\D/g, '').length < 7) return { error: 'A valid phone number is required' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: 'A valid email is required' };
  if (data.quantity && !/^\d{1,6}$/.test(data.quantity)) return { error: 'Quantity must be a number' };
  return { source: body.source, data, page: clean(body.page, MAX.page) };
}

export function formatTimestamp(date = new Date()) {
  const text = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(date);
  return `${text} IST`;
}

/** Builds { subject, html, text } for a parsed lead. */
export function buildEmail({ source, data, page }, now = new Date()) {
  const def = SOURCES[source];
  const when = formatTimestamp(now);
  const origin = def.label + (source === 'enquiry' && data.product ? ` · ${data.product}` : source === 'catalogue' && data.catalogue ? ` · ${data.catalogue}` : '');
  const title = def.short;
  const subtitle = source === 'enquiry' ? data.product : source === 'catalogue' ? `${data.catalogue} catalogue` : `From ${data.name}`;
  const subject = oneLine(`[${BRAND_NAME}] ${title}${source === 'enquiry' ? ` - ${data.product}` : source === 'catalogue' ? ` - ${data.catalogue}` : ''} - ${data.name}`);

  const rows = def.fields.filter((f) => f !== 'message' && data[f]).map((f) => [LABELS[f], data[f], f]);
  const meta = [['Source', origin], ['Received', when], ...(page ? [['Page', page]] : [])];

  const td = 'padding:11px 0;border-bottom:1px solid #e6edf7;font-size:14px;line-height:1.5;vertical-align:top;';
  const row = ([k, v, f]) => {
    let val = esc(v);
    if (f === 'email') val = `<a href="mailto:${esc(v)}" style="color:#1a6fd1;text-decoration:none">${val}</a>`;
    if (f === 'phone') val = `<a href="tel:${esc(v.replace(/[^\d+]/g, ''))}" style="color:#1a6fd1;text-decoration:none">${val}</a>`;
    return `<tr><td style="${td}width:130px;color:#6b7a96">${esc(k)}</td><td style="${td}color:#0b2557;font-weight:600">${val}</td></tr>`;
  };
  const metaRow = ([k, v]) => `<tr><td style="padding:3px 14px 3px 0;font-size:12.5px;color:#8fa6cc;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:3px 0;font-size:12.5px;color:#fff;word-break:break-all">${esc(v)}</td></tr>`;
  const replySubject = encodeURIComponent(`Re: your ${def.short.toLowerCase()} - ${BRAND_NAME}`);
  const phoneHref = esc(data.phone.replace(/[^\d+]/g, ''));

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#eef3fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(`${title} from ${data.name} (${data.phone})`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3fb"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(10,47,117,.12)">
  <tr><td style="background:#0a2f75;background-image:linear-gradient(135deg,#061a45,#0d57c2);padding:28px 32px">
    <div style="font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#8fd6ff;font-weight:700">${BRAND_NAME} &middot; New website lead</div>
    <div style="margin-top:10px;font-size:26px;line-height:1.25;color:#ffffff;font-weight:800">${esc(title)}</div>
    <div style="margin-top:4px;font-size:16px;color:#cfe3fb">${esc(subtitle)}</div>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:18px">${meta.map(metaRow).join('')}</table>
  </td></tr>
  <tr><td style="padding:26px 32px 8px">
    <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#6b7a96;font-weight:700;margin-bottom:4px">Customer details</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.map(row).join('')}</table>
  </td></tr>
  ${data.message ? `<tr><td style="padding:14px 32px 4px">
    <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#6b7a96;font-weight:700;margin-bottom:8px">Message</div>
    <div style="background:#f3f7fd;border-left:4px solid #1a8fe0;border-radius:8px;padding:14px 16px;font-size:14.5px;line-height:1.65;color:#0b2557;white-space:pre-wrap">${esc(data.message)}</div>
  </td></tr>` : ''}
  <tr><td style="padding:24px 32px 30px">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td style="border-radius:999px;background:#0a2f75"><a href="mailto:${esc(data.email)}?subject=${replySubject}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none">Reply to ${esc(data.name.split(' ')[0])}</a></td>
      <td style="width:10px"></td>
      <td style="border-radius:999px;border:1px solid #c9d8ef"><a href="tel:${phoneHref}" style="display:inline-block;padding:11px 22px;font-size:14px;font-weight:700;color:#0a2f75;text-decoration:none">Call ${esc(data.phone)}</a></td>
    </tr></table>
  </td></tr>
  <tr><td style="background:#f6f9fe;padding:18px 32px;font-size:12px;line-height:1.6;color:#8090ad">
    This message was sent automatically from the ${BRAND_NAME} website. Replying to this email goes straight to the customer.
  </td></tr>
</table>
</td></tr></table>
</body></html>`;

  const text = [
    `${BRAND_NAME} - New website lead`,
    title.toUpperCase(),
    '',
    ...meta.map(([k, v]) => `${k}: ${v}`),
    '',
    'CUSTOMER DETAILS',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    ...(data.message ? ['', 'MESSAGE', data.message] : []),
    '',
    `Received (ISO): ${now.toISOString()}`,
    'Reply to this email to respond directly to the customer.',
  ].join('\n');

  return { subject, html, text };
}

/**
 * Handles one submission. `env` is process.env-like. With `dryRun` and no API key the email is
 * printed to the console instead of sent (local development only).
 * Returns { status, body } ready to send as JSON.
 */
export async function handleLead(body, env, { dryRun = false } = {}) {
  const parsed = parseLead(body);
  if (parsed.error) return { status: 400, body: { error: parsed.error } };
  const email = buildEmail(parsed);
  const key = env.RESEND_API_KEY;

  if (!key) {
    if (dryRun) {
      console.warn(`\n[lead] RESEND_API_KEY is not set, so this email was NOT sent. It would have gone to ${env.LEAD_TO_EMAIL || DEFAULT_TO}:\n${email.subject}\n\n${email.text}\n`);
      return { status: 200, body: { ok: true, dryRun: true } };
    }
    console.error('[lead] RESEND_API_KEY is not set');
    return { status: 500, body: { error: 'Email service is not configured' } };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.RESEND_FROM || DEFAULT_FROM,
        to: [env.LEAD_TO_EMAIL || DEFAULT_TO],
        reply_to: parsed.data.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error('[lead] Resend rejected the email', res.status, await res.text().catch(() => ''));
      return { status: 502, body: { error: 'Email could not be sent' } };
    }
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('[lead] Resend request failed', err);
    return { status: 502, body: { error: 'Email could not be sent' } };
  }
}
