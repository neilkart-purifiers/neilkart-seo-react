import { useCallback, useEffect, useState } from 'react';
import SectionHeader from '../ui/SectionHeader';
import Bubbles from '../effects/Bubbles';
import Wave, { WAVES } from '../effects/Wave';
import { useCountTo } from '../../hooks/useCountTo';
import { formatNumber } from '../../utils';
import { STAGES } from '../../data/content';

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Self-playing 7-stage journey. Click any cartridge to jump to it. */
export default function PurificationProcess() {
  const [active, setActive] = useState({ index: 0, wrap: false });
  const [shown, setShown] = useState(0);   // stage whose text is displayed (swaps after a fade)
  const [swap, setSwap] = useState(false);
  const [run, setRun] = useState(0);       // bump to restart the autoplay timer
  const tds = useCountTo(STAGES[active.index].tds);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((p) => ({ index: (p.index + 1) % STAGES.length, wrap: p.index === STAGES.length - 1 }));
    }, reduced() ? 4000 : 2200);
    return () => clearInterval(id);
  }, [run]);

  useEffect(() => {
    setSwap(true);
    const t = setTimeout(() => { setShown(active.index); setSwap(false); }, 180);
    return () => clearTimeout(t);
  }, [active.index]);

  const jump = useCallback((i) => {
    setActive((p) => ({ index: i, wrap: i === 0 && p.index > 0 }));
    setRun((r) => r + 1);
  }, []);

  return (
    <section className="proc" id="process">
      <Wave className="wv t" layers={[{ d: WAVES.topEdge40, fill: 'var(--ice)' }]} />
      <Bubbles count={16} className="pbub" />
      <div className="wrap">
        <SectionHeader title="Seven stages." accent="One clear glass."
          text="Watch a drop of raw water travel through our purifier. It turns from muddy to crystal clear as each stage does its work." />
        <div className="pl">
          <div className="pipe" />
          <div className="dp" style={{ left: `${((active.index + 0.5) / STAGES.length) * 100}%`, transition: active.wrap ? 'none' : undefined }} />
          {STAGES.map((s, i) => (
            <button key={s.name} type="button" className={`sg${i === active.index ? ' on' : ''}`}
              onClick={() => jump(i)} aria-label={`Stage ${i + 1}: ${s.name}`}>
              <div className="cr"><div className="lv" style={{ '--c': s.color }} /></div>
              <span className="nd">{i + 1}</span><b>{s.name}</b>
            </button>
          ))}
        </div>
        <div className="pn">
          <div className={swap ? 'sw' : undefined} aria-live="polite">
            <small>Stage {shown + 1} of {STAGES.length}</small>
            <h3>{STAGES[shown].name}</h3>
            <p>{STAGES[shown].text}</p>
            <div className="bar">{STAGES.map((s, j) => <i key={s.name} className={j <= active.index ? 'f' : undefined} />)}</div>
          </div>
          <div className="tv"><b>{formatNumber(tds)}</b><span>TDS after this stage</span></div>
        </div>
      </div>
      <Wave className="wv b2" layers={[{ d: WAVES.bottomA, fill: 'var(--w)' }]} />
      <Wave className="wv b" layers={[{ d: WAVES.bottomB, fill: 'var(--w)' }]} />
    </section>
  );
}
