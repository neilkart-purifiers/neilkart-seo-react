import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Check, Download, House, LoaderCircle, Mail, Phone, User } from 'lucide-react';
import Button from './Button';
import Modal from './Modal';
import Field, { PHONE_RULES } from './Field';
import { CATALOGUES } from '../../data/content';
import { enquiryMailto, readForm } from '../../utils';
import { sendLead } from '../../services/sendLead';
import '../../styles/catalogue.css';

const ICONS = { commercial: Building2, domestic: House };

/** Catalogue flow: choose a range, enter details, then download (or request it if there is no PDF yet). */
export default function CatalogueModal({ onClose }) {
  const [catalogue, setCatalogue] = useState(null);
  const [lead, setLead] = useState(null);
  const [sending, setSending] = useState(false);
  const step = !catalogue ? 1 : !lead ? 2 : 3;

  const name = catalogue?.label.toLowerCase();

  // Emails the lead to NeilKart, then unlocks the download. A failed email never blocks the PDF.
  async function handleLead(e) {
    e.preventDefault();
    if (sending) return;
    const details = readForm(e.currentTarget);
    setSending(true);
    try {
      await sendLead('catalogue', { ...details, catalogue: `${catalogue.label} purifiers` });
    } catch {
      /* the visitor still gets the catalogue */
    }
    setLead(details);
    setSending(false);
  }

  return (
    <Modal onClose={onClose} step={step}>
      <span className="badge">{step === 3 ? (catalogue.file ? 'Catalogue ready' : 'One last tap') : `Catalogue · Step ${step} of 2`}</span>

      {step === 1 && (
        <>
          <h2 id="dlg-title" tabIndex={-1}>Choose a catalogue</h2>
          <p className="sub">Which purifier range would you like to explore?</p>
          <div className="cat-c">
            {CATALOGUES.map((c) => {
              const Icon = ICONS[c.id];
              return (
                <button type="button" key={c.id} onClick={() => setCatalogue(c)}>
                  <span className="ci"><Icon size={26} strokeWidth={1.75} aria-hidden="true" /></span>
                  <span className="ct"><b>{c.label} Purifiers</b><small>{c.text}</small></span>
                  <span className="ca"><ArrowRight size={18} aria-hidden="true" /></span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 id="dlg-title" tabIndex={-1}>Get the {name} catalogue</h2>
          <p className="sub">{catalogue.file ? 'Enter your details to unlock the downloadable PDF.' : 'Enter your details to request a copy from our team.'}</p>
          <form onSubmit={handleLead}>
            <div className="ff">
              <Field label="Name" icon={User} name="name" autoComplete="name" placeholder="Your name" required />
              <Field label="Phone" icon={Phone} name="phone" placeholder="Your phone number" required {...PHONE_RULES} />
              <Field label="Email" icon={Mail} wide name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </div>
            <div className="dlg-a">
              <Button variant="primary" type="submit" disabled={sending}>
                {sending ? <>Please wait<LoaderCircle className="spin" size={18} aria-hidden="true" /></> : <>{catalogue.file ? 'Continue to download' : 'Continue'}<ArrowRight size={18} aria-hidden="true" /></>}
              </Button>
              <button type="button" className="cat-b" onClick={() => setCatalogue(null)}><ArrowLeft size={16} aria-hidden="true" />Change catalogue</button>
            </div>
          </form>
        </>
      )}

      {step === 3 && (
        <div className={`cat-r${catalogue.cover ? ' has' : ''}`}>
          {catalogue.cover && <img src={catalogue.cover} alt={`${catalogue.label} catalogue cover`} width="480" height="678" />}
          <div>
            {catalogue.file && <span className="ok"><Check size={24} strokeWidth={2.5} aria-hidden="true" /></span>}
            <h2 id="dlg-title" tabIndex={-1}>Thanks, {lead.name}.</h2>
            {catalogue.file ? (
              <>
                <p className="sub">Your {name} catalogue is ready.</p>
                <Button variant="primary" href={catalogue.file} download={catalogue.fileName}><Download size={18} aria-hidden="true" />Download PDF</Button>
                <small className="dlg-n">{catalogue.meta}</small>
              </>
            ) : (
              <>
                <p className="sub">Send us your request and our team will share the {name} catalogue with you.</p>
                <Button variant="primary" href={enquiryMailto(`${catalogue.label} catalogue request`, { Name: lead.name, Phone: lead.phone, Email: lead.email })}><Mail size={18} aria-hidden="true" />Send request by email</Button>
                <small className="dlg-n">Opens your email app with your details filled in.</small>
              </>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
