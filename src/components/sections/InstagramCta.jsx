import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '../ui/icons';
import Bubbles from '../effects/Bubbles';
import { SOCIALS } from '../../data/content';
import '../../styles/instagram.css';

const INSTAGRAM = SOCIALS.find((s) => s.icon === 'instagram').href;
const TOPICS = ['Water care', 'Product stories', 'Community'];

/** "Follow us on Instagram" card. Used on the About and Contact pages. */
export default function InstagramCta() {
  return (
    <aside className="igc" aria-labelledby="igc-title">
      <Bubbles count={16} className="igc-bub" size={[8, 22]} duration={[9, 18]} />
      <div className="igc-t">
        <span className="igc-pill"><InstagramIcon width={16} height={16} aria-hidden="true" />Follow along</span>
        <h2 id="igc-title">Good water. Good stories.</h2>
        <p>Follow NeilKart for water-care tips, product stories, and a look behind the scenes.</p>
        <ul>{TOPICS.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <a className="igc-btn" href={INSTAGRAM} target="_blank" rel="noreferrer">
        <InstagramIcon className="ig" width={20} height={20} aria-hidden="true" />
        Follow NeilKart on Instagram
        <ArrowUpRight className="ar" size={18} aria-hidden="true" />
      </a>
    </aside>
  );
}
