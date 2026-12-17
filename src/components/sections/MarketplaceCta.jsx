import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MARKETPLACES } from '../../data/content';
import amazonLogo from '../../assets/stores/amazon-white.png';
import flipkartLogo from '../../assets/stores/flipkart-white.png';
import '../../styles/marketplace.css';

const LOGOS = { Amazon: amazonLogo, Flipkart: flipkartLogo };
const MAX_TILT = 5; // degrees

/** Tilts the card towards the pointer (mouse and pen only) and moves a light spot with it. */
function useTilt() {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((x - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - y) * 2 * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    el.style.setProperty('--px', ((x - 0.5) * 2).toFixed(3));
    el.classList.add('on');
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    ['--rx', '--ry', '--px'].forEach((p) => el.style.setProperty(p, '0'));
    el.classList.remove('on');
  };
  return { ref, onPointerMove: move, onPointerLeave: leave, onPointerCancel: leave };
}

/**
 * "Also available on" banner. `edge` is the page colour behind it; pass the same value to the
 * CallToAction that follows so its top wave blends in.
 */
export default function MarketplaceCta({ edge = 'var(--w)' }) {
  const tilt = useTilt();
  return (
    <section className="mpc" style={{ background: edge }} aria-labelledby="mpc-h">
      <div className="wrap">
        <div className="mpc-card" {...tilt}>
          <i className="mpc-orb a" aria-hidden="true" /><i className="mpc-orb b" aria-hidden="true" />
          <span className="mpc-eye">Also available on</span>
          <h2 id="mpc-h">Find NeilKart on your <span>favourite store.</span></h2>
          <div className="mpc-links">
            {MARKETPLACES.map((m, i) => (
              <span key={m.label} className="mpc-i">
                {i > 0 && <b className="mpc-div" aria-hidden="true" />}
                <a className={m.label.toLowerCase()} href={m.href} target="_blank" rel="noopener noreferrer" aria-label={`${m.label} (opens in a new tab)`}>
                  <img src={LOGOS[m.label]} alt="" />
                  <small>Visit store<ArrowUpRight size={14} aria-hidden="true" /></small>
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
