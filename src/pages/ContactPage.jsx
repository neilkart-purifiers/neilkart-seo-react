import { useState } from 'react';
import { ArrowRight, ArrowUpRight, LoaderCircle, Mail, MapPin, MessageSquareText, Phone, User } from 'lucide-react';
import Button from '../components/ui/Button';
import Field, { PHONE_RULES } from '../components/ui/Field';
import GradientText from '../components/ui/GradientText';
import InstagramCta from '../components/sections/InstagramCta';
import Bubbles from '../components/effects/Bubbles';
import { BRAND, OFFICES } from '../data/content';
import { readForm } from '../utils';
import { sendLead } from '../services/sendLead';
import '../styles/contact.css';

const CHANNELS = [
  { icon: Phone, label: 'Call us', value: BRAND.phone, href: `tel:${BRAND.tel}` },
  { icon: Mail, label: 'Email us', value: BRAND.email, href: `mailto:${BRAND.email}` },
  { icon: MapPin, label: 'Registered office', value: BRAND.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.address)}`, external: true },
];

export default function ContactPage() {
  const [status, setStatus] = useState('idle'); // idle | sending | error | sent

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    setStatus('sending');
    try {
      await sendLead('contact', readForm(form));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }
  const sending = status === 'sending';

  return (
    <main className="ctp" id="top">
      <div className="blob b1" /><div className="blob b2" />
      <Bubbles count={10} className="bub" />
      <div className="wrap">
        <header>
          <span className="badge fi"><b />We are here to help</span>
          <h1 className="fi">Let’s find the right <GradientText>water solution.</GradientText></h1>
          <p className="sub fi">Talk to our team about a free water test, choosing a purifier, installation or ongoing service.</p>
        </header>

        <div className="ctg fi">
          <section className="cti">
            <h2>Talk to us</h2>
            <p>Reach us directly, whichever way suits you.</p>
            <ul>
              {CHANNELS.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
                    <span className="ic"><Icon size={20} aria-hidden="true" /></span>
                    <span><small>{label}</small><strong>{value}</strong></span>
                    <ArrowUpRight className="go" size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="ctf">
            <h2>Request a callback</h2>
            <p className="sub">Share a few details and we will get back to you.</p>
            <form onSubmit={handleSubmit}>
              <div className="ff">
                <Field label="Name" icon={User} name="name" autoComplete="name" placeholder="Your name" required />
                <Field label="Phone" icon={Phone} name="phone" placeholder="Your phone number" required {...PHONE_RULES} />
                <Field label="Email" icon={Mail} wide name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                <Field label="How can we help?" icon={MessageSquareText} as="textarea" wide name="message" placeholder="Your water source, daily use, or the purifier you have in mind" required />
              </div>
              <Button variant="primary" type="submit" disabled={sending}>
                {sending ? <>Sending<LoaderCircle className="spin" size={18} aria-hidden="true" /></> : <>Send request<ArrowRight size={18} aria-hidden="true" /></>}
              </Button>
              <p className="ctn" role="status">
                {status === 'sent' && 'Thanks. We have your request and will get back to you soon.'}
                {status === 'error' && <>We could not send your request. Please call <a href={`tel:${BRAND.tel}`}>{BRAND.phone}</a>.</>}
              </p>
            </form>
          </section>
        </div>

        <section className="cto" aria-labelledby="cto-h">
          <h2 id="cto-h">Our <GradientText>offices.</GradientText></h2>
          <p>Visit us at any of our locations.</p>
          <ul>
            {OFFICES.map(({ city, address }) => (
              <li key={city}>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer">
                  <span className="ic"><MapPin size={22} aria-hidden="true" /></span>
                  <span><small>Visit us</small><strong>{city}</strong><em>{address}</em></span>
                  <ArrowUpRight className="go" size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <InstagramCta />
      </div>
    </main>
  );
}
