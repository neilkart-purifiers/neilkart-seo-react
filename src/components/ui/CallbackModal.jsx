import { useState } from 'react';
import { ArrowRight, Check, LoaderCircle, Mail, MessageSquareText, Phone, User } from 'lucide-react';
import Button from './Button';
import Field, { PHONE_RULES } from './Field';
import Modal from './Modal';
import { BRAND } from '../../data/content';
import { readForm } from '../../utils';
import { sendLead } from '../../services/sendLead';

export default function CallbackModal({ onClose }) {
  const [status, setStatus] = useState('idle'); // idle | sending | error | sent
  const [name, setName] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const details = readForm(e.currentTarget);
    setStatus('sending');
    try {
      await sendLead('callback', details);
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
          <p className="sub">We have your request and will call you back soon.</p>
          <Button variant="primary" onClick={onClose}>Done</Button>
        </div>
      </Modal>
    );
  }

  const sending = status === 'sending';
  return (
    <Modal onClose={onClose} step="form">
      <span className="badge"><b />We are here to help</span>
      <h2 id="dlg-title" tabIndex={-1}>Request a callback</h2>
      <p className="sub">Share your details and our team will call you back.</p>
      <form onSubmit={handleSubmit}>
        <div className="ff">
          <Field label="Name" icon={User} name="name" autoComplete="name" placeholder="Your name" required />
          <Field label="Phone" icon={Phone} name="phone" placeholder="Your phone number" required {...PHONE_RULES} />
          <Field label="Email" icon={Mail} wide name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <Field label="Message" icon={MessageSquareText} as="textarea" wide name="message" placeholder="Tell us about your water source or the purifier you need" />
        </div>
        {status === 'error' && (
          <p className="dlg-e" role="alert">We could not send your request. Please try again, or call <a href={`tel:${BRAND.tel}`}>{BRAND.phone}</a>.</p>
        )}
        <div className="dlg-a">
          <Button variant="primary" type="submit" disabled={sending}>
            {sending ? <>Sending<LoaderCircle className="spin" size={18} aria-hidden="true" /></> : <>Request callback<ArrowRight size={18} aria-hidden="true" /></>}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
