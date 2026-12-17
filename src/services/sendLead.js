/**
 * Sends a form submission to /api/lead, which emails it to NeilKart through Resend.
 * `source` is one of: 'callback' | 'contact' | 'enquiry' | 'catalogue'.
 * Throws if the server did not accept it.
 */
export async function sendLead(source, details) {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source, page: window.location.href, ...details }),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
}
