import { FlaskConical, Headset } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';
import { CERT_LOGOS, PROMISES } from '../../data/content';
import '../../styles/certifications.css';

const ICONS = { lab: FlaskConical, service: Headset };

/** Certification marks and service promises. Used on the home and About pages. */
export default function Certifications() {
  return (
    <section className="sec" id="certifications">
      <div className="wrap">
        <SectionHeader title="Trusted, tested and" accent="certified."
          text="Every NeilKart purifier is built to recognised standards and checked before it leaves our plant." />
        <Reveal as="ul" className="certs">
          {CERT_LOGOS.map((c) => (
            <li key={c.id}>
              <span className={`mark ${c.id}`} role="img" aria-label={c.alt} style={{ '--mark': `url("${c.logo}")` }} />
              <h3>{c.title}</h3><p>{c.text}</p>
            </li>
          ))}
        </Reveal>
        <Reveal className="promises">
          {PROMISES.map((p) => {
            const Icon = ICONS[p.icon];
            return (
              <div key={p.title}>
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
