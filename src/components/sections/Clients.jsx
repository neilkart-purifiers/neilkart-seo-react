import SectionHeader from '../ui/SectionHeader';
import Marquee from '../ui/Marquee';
import Bubbles from '../effects/Bubbles';
import Wave, { WAVES } from '../effects/Wave';
import ClientLogo from './ClientLogo';
import { CLIENTS } from '../../data/content';
import '../../styles/clients.css';

/** Deep-blue wave band directly under the hero, with one scrolling row of clients. */
export default function Clients() {
  return (
    <section className="cm-sec" id="clients">
      <Wave className="wv t cm-back" layers={[{ d: WAVES.topEdge50, fill: 'var(--ice)', opacity: 0.35 }]} />
      <Wave className="wv t" layers={[{ d: WAVES.topEdge40, fill: 'var(--ice)' }]} />
      <Bubbles count={10} className="pbub" size={[6, 22]} duration={[9, 18]} />
      <div className="wrap">
        <SectionHeader title="Our" accent="clients."
          text="Hotels, hospitals, schools and businesses that rely on NeilKart for safe drinking water." />
      </div>
      <div className="cm">
        <Marquee items={CLIENTS.map((c) => <ClientLogo key={c.name} {...c} />)} duration={80} label="Our clients" />
      </div>
      <Wave className="wv b2" layers={[{ d: WAVES.bottomA, fill: 'var(--ice)' }]} />
      <Wave className="wv b" layers={[{ d: WAVES.bottomB, fill: 'var(--ice)' }]} />
    </section>
  );
}
