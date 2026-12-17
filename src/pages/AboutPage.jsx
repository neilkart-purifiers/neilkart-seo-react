import { ArrowDown, ArrowUpRight, Award, BadgeCheck, Droplets, Headset, Leaf, MapPin, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import GradientText from '../components/ui/GradientText';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import Bubbles from '../components/effects/Bubbles';
import Wave, { WAVES } from '../components/effects/Wave';
import InstagramCta from '../components/sections/InstagramCta';
import Certifications from '../components/sections/Certifications';
import CallToAction from '../components/sections/CallToAction';
import AboutVisual from '../components/sections/AboutVisual';
import { useCountTo } from '../hooks/useCountTo';
import { useReveal } from '../hooks/useReveal';
import cover from '../assets/catalogue-commercial-cover.jpg';
import { ABOUT_REASONS, ABOUT_STATS, ABOUT_STEPS, BRAND } from '../data/content';
import { formatNumber } from '../utils';
import '../styles/about.css';

const ICONS = { award: Award, support: Headset, shield: ShieldCheck, leaf: Leaf, badge: BadgeCheck, pin: MapPin };

function Stat({ value, suffix, label, index }) {
  const [ref, shown] = useReveal(index);
  const n = useCountTo(shown ? value : 0, 1600);
  return (
    <div ref={ref}>
      <b aria-hidden="true">{formatNumber(n)}{suffix}</b>
      <b className="sr">{formatNumber(value)}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="abt" id="top">
      <section className="abh">
        <Bubbles count={16} className="pbub" />
        <div className="wrap abh-g">
          <div>
            <span className="abh-tag fi"><Droplets size={16} aria-hidden="true" />{BRAND.tagline}</span>
            <h1 className="fi">Good water<br />should feel<br /><span>simple.</span></h1>
            <p className="fi">NeilKart builds water purifiers for homes and businesses, with lower maintenance costs and service support that continues long after installation.</p>
            <div className="abh-a fi">
              <Button href="/contact">Talk to our team<ArrowUpRight size={18} aria-hidden="true" /></Button>
              <Button variant="glass" href="/about#story">Our story<ArrowDown size={18} aria-hidden="true" /></Button>
            </div>
          </div>
          <div className="abh-v fi">
            <AboutVisual />
            <div className="abh-c one"><Award size={20} aria-hidden="true" /><span><b>10+ years</b>of expertise</span></div>
            <div className="abh-c two"><BadgeCheck size={20} aria-hidden="true" /><span><b>ISO and CE</b>certified</span></div>
          </div>
        </div>
        <Wave className="wv b" layers={[{ d: WAVES.ctaFront, fill: 'var(--w)' }]} />
      </section>

      <div className="wrap">
        <Reveal className="abs">
          {ABOUT_STATS.map((s, i) => <Stat key={s.label} index={i} {...s} />)}
        </Reveal>
      </div>

      <section className="sec" id="story">
        <div className="wrap abo">
          <Reveal>
            <h2>Why we <GradientText>started.</GradientText></h2>
            <p className="lead">Choosing a water purifier can feel complicated. Water sources vary, every home has different needs, and ongoing maintenance matters as much as the purifier itself.</p>
            <p>NeilKart brings those pieces together: practical purification options, clear guidance, and service support from installation onward. We help people find a setup that fits their water and their everyday use.</p>
            <p>From compact home units to larger systems for businesses, our focus stays the same: dependable clean water, with care that continues after installation.</p>
          </Reveal>
          <Reveal className="abo-v" index={1}>
            <img src={cover} alt="Cover of the NeilKart commercial catalogue" width="480" height="678" loading="lazy" />
            <blockquote><Droplets size={22} aria-hidden="true" />{BRAND.tagline}</blockquote>
          </Reveal>
        </div>
      </section>

      <section className="sec ice">
        <div className="wrap">
          <SectionHeader title="Why choose" accent="NeilKart." text="What you can expect from us, before and after you buy." />
          <div className="abr">
            {ABOUT_REASONS.map((r, i) => {
              const Icon = ICONS[r.icon];
              return (
                <Reveal as="article" key={r.title} index={i}>
                  <span><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>
                  <h3>{r.title}</h3><p>{r.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeader title="How we" accent="work." text="Three simple steps from your tap to a clean glass." />
          <ol className="abw">
            {ABOUT_STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} index={i}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <h3>{s.title}</h3><p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Certifications />
      <div className="wrap igc-sec"><InstagramCta /></div>
      <CallToAction />
    </main>
  );
}
