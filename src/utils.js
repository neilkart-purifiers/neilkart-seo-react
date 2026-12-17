import { BRAND } from './data/content';

export const formatNumber = (n) => Math.round(n).toLocaleString('en-US');

/** mailto: link to NeilKart. `details` is { Label: value }; empty values are skipped. */
export function enquiryMailto(subject, details) {
  const body = Object.entries(details).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\r\n');
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Trimmed { name: value } from a submitted form. */
export const readForm = (form) => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));

/** 20000 -> "₹20,000" */
export const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;
