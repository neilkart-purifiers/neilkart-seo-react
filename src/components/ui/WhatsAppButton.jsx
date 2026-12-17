import { BRAND, WHATSAPP_MESSAGE } from '../../data/content';
import { WhatsAppIcon } from './icons';

const HREF = `https://wa.me/${BRAND.tel.replace(/\D/g, '')}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/** Floating "chat on WhatsApp" button, fixed to the bottom right of every page. */
export default function WhatsAppButton() {
  return (
    <a className="wa-fab" href={HREF} target="_blank" rel="noopener noreferrer" aria-label="Chat with NeilKart on WhatsApp (opens in a new tab)">
      <WhatsAppIcon width="30" height="30" aria-hidden="true" />
      <span className="wa-tip" aria-hidden="true">Chat on WhatsApp</span>
    </a>
  );
}
