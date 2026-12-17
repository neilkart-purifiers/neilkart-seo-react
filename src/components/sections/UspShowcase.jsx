import { useState } from 'react';
import { BadgeCheck, Building2, Droplets, House, MapPin, PenTool, Power, ShieldCheck, Utensils, Wrench } from 'lucide-react';
import GradientText from '../ui/GradientText';
import Bubbles from '../effects/Bubbles';
import { VISUALS } from './UspVisuals';
import { USPS } from '../../data/content';
import '../../styles/usp.css';

const pad = (n) => String(n).padStart(2, '0');
const MODES = [['commercial', 'Commercial', Building2], ['domestic', 'Domestic', House]];
const ICONS = { steel: ShieldCheck, power: Power, maint: Wrench, network: MapPin, design: PenTool, food: Utensils, warranty: BadgeCheck, mineral: Droplets };

/**
 * Interactive feature highlights. The active feature's progress bar drives auto-advance
 * (CSS pauses it on hover and keyboard focus, and turns it off for reduced motion).
 */
export default function UspShowcase() {
  const [mode, setMode] = useState('commercial');
  const [idx, setIdx] = useState(0);
  const list = USPS[mode];
  const cur = list[idx];
  const Visual = VISUALS[cur.visual];

  const switchMode = (m) => { if (m !== mode) { setMode(m); setIdx(0); } };

  return (
    <section className="sec ice ux-sec" id="why">
      <div className="wrap">
        <div className="ux-head">
          <h2>Built different, <GradientText>inside and out.</GradientText></h2>
          <p className="sub">A few glimpses of what sets NeilKart purifiers apart. Pick a range, then tap a feature.</p>
          <div className={`seg${mode === 'domestic' ? ' dom' : ''}`} role="group" aria-label="Purifier range">
            <i />
            {MODES.map(([m, label, Icon]) => (
              <button key={m} type="button" aria-pressed={mode === m} className={mode === m ? 'on' : undefined} onClick={() => switchMode(m)}>
                <Icon size={17} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>

        <div className="ux">
          <ul className="ux-list" key={mode}>
            {list.map((u, i) => {
              const Icon = ICONS[u.visual];
              const on = i === idx;
              return (
                <li key={u.id} style={{ animationDelay: `${i * 0.06}s` }}>
                  <button type="button" className={on ? 'on' : undefined} aria-pressed={on} onClick={() => setIdx(i)}>
                    <span className="ux-ic"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="ux-t">{u.title}</span>
                    <span className="ux-d"><span>{u.text}</span></span>
                    {on && <span className="ux-bar" aria-hidden="true"><i onAnimationEnd={() => setIdx((idx + 1) % list.length)} /></span>}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="ux-stage">
            <div className="ux-rings" aria-hidden="true"><i /><i /><i /></div>
            <Bubbles count={8} className="pbub" size={[6, 20]} duration={[10, 18]} />
            <span className="ux-num" aria-hidden="true">{pad(idx + 1)}</span>
            <div className="vis" key={`${mode}-${cur.id}`}><Visual /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
