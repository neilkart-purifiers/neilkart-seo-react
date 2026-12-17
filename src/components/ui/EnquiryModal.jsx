import { useState } from 'react';
import { ArrowRight, Check, Hash, LoaderCircle, Mail, MapPin, MessageSquareText, Phone, User } from 'lucide-react';
import Button from './Button';
import Field, { PHONE_RULES } from './Field';
import Modal from './Modal';
import { BRAND } from '../../data/content';
import { formatPrice, readForm } from '../../utils';
import { sendLead } from '../../services/sendLead';

/** Enquiry form for one product. */
export default function EnquiryModal({ product, onClose }) {
  const [status, setStatus] = useState('idle'); // idle | sending | error | sent
  const [name, setName] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const details = readForm(e.currentTarget);
    setStatus('sending');
    try {
      await sendLead('enquiry', { product: product.name, model: product.model, ...details });
      setName(details.name);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <Modal onClose={onClose} step="sent">
        <div className="dlg-d">
          <span className="ok"><Check size={34} strokeWidth={2.5} aria-hidden="true" /></span>
          <h2 id="dlg-title" tabIndex={-1}>Thanks, {name}.</h2>
          <p className="sub">We have your enquiry for the {product.name} and will get back to you soon.</p>
          <Button variant="primary" onClick={onClose}>Done</Button>
        </div>
      </Modal>
    );
  }

  const sending = status === 'sending';
  return (
    <Modal onClose={onClose} step="form">
      <h2 id="dlg-title" className="enq-t" tabIndex={-1}>Enquire now</h2>
      <div className="enq-p">
        <span className="stage"><img src={product.images[0].src} alt="" /></span>
        <span><b>{product.name}</b><small>Model {product.model} · MRP {formatPrice(product.price)}</small></span>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="ff">
          <Field label="Name" icon={User} name="name" autoComplete="name" placeholder="Your name" required />
          <Field label="Phone" icon={Phone} name="phone" placeholder="Your phone number" required {...PHONE_RULES} />
          <Field label="Email" icon={Mail} wide name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <Field label="City" icon={MapPin} name="city" autoComplete="address-level2" placeholder="Your city" />
          <Field label="Quantity" icon={Hash} name="quantity" type="number" min="1" step="1" inputMode="numeric" placeholder="1" />
          <Field label="Message" icon={MessageSquareText} as="textarea" wide name="message" placeholder="Your water source, daily use or any question" />
        </div>
        {status === 'error' && (
          <p className="dlg-e" role="alert">We could not send your enquiry. Please try again, or call <a href={`tel:${BRAND.tel}`}>{BRAND.phone}</a>.</p>
        )}
        <div className="dlg-a">
          <Button variant="primary" type="submit" disabled={sending}>
            {sending ? <>Sending<LoaderCircle className="spin" size={18} aria-hidden="true" /></> : <>Send enquiry<ArrowRight size={18} aria-hidden="true" /></>}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
