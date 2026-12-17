import { useCallback, useState } from 'react';
import { ArrowRight, CalendarCheck, Filter, Phone, Settings2, Wrench } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import Button from '../components/ui/Button';
import CallbackModal from '../components/ui/CallbackModal';
import SectionHeader from '../components/ui/SectionHeader';
import { BRAND } from '../data/content';
import { PRODUCTS } from '../data/products';

const SERVICES = [
  { icon: Settings2, title: 'Installation', text: 'Fitting and set-up at your home or workplace.' },
  { icon: CalendarCheck, title: 'Routine servicing', text: 'Scheduled check-ups that keep your purifier working well.' },
  { icon: Filter, title: 'Filter changes', text: 'Timely replacement of filters and membranes.' },
  { icon: Wrench, title: 'Repairs and support', text: 'Help from our own team when something is not right.' },
];

const STEPS = [
  { title: 'Tell us your model', text: 'Share your purifier, location and water source.' },
  { title: 'Get your plan', text: 'We suggest an AMC that suits your usage and send you a quote.' },
  { title: 'Leave it to us', text: 'Our team looks after servicing and filter changes.' },
];

// Warranty per series, taken from the product list so the two never disagree.
const WARRANTY = [...new Map(PRODUCTS.map((p) => [p.series, {
  series: p.series, range: p.range === 'commercial' ? 'Commercial' : 'Domestic', term: p.facts.find(([k]) => k === 'Warranty')[1],
}])).values()];

export default function ServicePage() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <main id="top">
      <PageHero eyebrow="Service and AMC" title="Care that continues" accent="after installation."
        text="Installation, servicing and filter changes handled by our own support team, across Maharashtra and Chhattisgarh.">
        <div className="inf-a fi">
          <Button variant="primary" onClick={() => setOpen(true)} aria-haspopup="dialog">Request service<ArrowRight size={18} aria-hidden="true" /></Button>
          <Button variant="ghost" href={`tel:${BRAND.tel}`}><Phone size={17} aria-hidden="true" />{BRAND.phone}</Button>
        </div>
      </PageHero>

      <section className="inf-sec">
        <div className="wrap">
          <SectionHeader title="What we" accent="look after." />
          <ul className="inf-cards">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <li key={title}><i aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></i><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="inf-sec ice">
        <div className="wrap">
          <SectionHeader title="Annual Maintenance" accent="Contract."
            text="An AMC keeps your purifier serviced through the year, so you do not have to remember when it is due. Plans and pricing depend on your model and water." />
          <ol className="inf-steps">
            {STEPS.map((s, i) => <li key={s.title}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="inf-sec">
        <div className="wrap inf-w">
          <SectionHeader title="Warranty at a" accent="glance." text="Warranty terms are given with your purifier. Ask us about an AMC once your warranty ends." />
          <div className="inf-t"><table>
            <thead><tr><th scope="col">Series</th><th scope="col">Range</th><th scope="col">Warranty</th></tr></thead>
            <tbody>{WARRANTY.map((w) => <tr key={w.series}><th scope="row">{w.series}</th><td>{w.range}</td><td>{w.term}</td></tr>)}</tbody>
          </table></div>
        </div>
      </section>
      {open && <CallbackModal onClose={close} />}
    </main>
  );
}
