import { useCallback, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Button from '../ui/Button';
import CallbackModal from '../ui/CallbackModal';
import VideoModal from '../ui/VideoModal';
import GradientText from '../ui/GradientText';
import Bubbles from '../effects/Bubbles';
import PurifierAnimation from './PurifierAnimation';
import { HERO_STATS } from '../../data/content';

const delay = (s) => ({ animationDelay: `${s}s` });

export default function Hero() {
  const [modal, setModal] = useState(null); // 'demo' | 'video'
  const close = useCallback(() => setModal(null), []);
  return (
    <div className="hero-s">
      <div className="blob b1" /><div className="blob b2" />
      <Bubbles count={14} className="bub" />
      <section className="hero wrap">
        <div>
          <span className="badge fi" style={delay(0.2)}><b />Pure water, pure life.</span>
          <h1>
            <span className="ln"><span>Redefine</span></span>
            <span className="ln"><span className="grad">Sustainability</span></span>
          </h1>
          <p className="sub fi" style={{ ...delay(0.5), fontSize: 18 }}>
            Water purifiers with lower maintenance costs and end-to-end service support. Advanced 7-stage purification for every Indian home and business.
          </p>
          <div className="fi" style={{ ...delay(0.65), display: 'flex', flexWrap: 'wrap', gap: 12, margin: '32px 0 40px' }}>
            <Button variant="primary" onClick={() => setModal('demo')} aria-haspopup="dialog">Book a free demo<ArrowRight size={18} aria-hidden="true" /></Button>
            <Button onClick={() => setModal('video')} aria-haspopup="dialog"><Play size={16} aria-hidden="true" />See how it works</Button>
          </div>
          <div className="stats fi" style={delay(0.8)}>
            {HERO_STATS.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
          </div>
        </div>
        <PurifierAnimation style={{ animationDelay: '.35s', animationDuration: '1.2s' }} />
      </section>
      {modal === 'demo' && <CallbackModal onClose={close} />}
      {modal === 'video' && <VideoModal onClose={close} />}
    </div>
  );
}
