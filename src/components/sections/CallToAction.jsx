import { useCallback, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import Button from '../ui/Button';
import CatalogueModal from '../ui/CatalogueModal';
import Bubbles from '../effects/Bubbles';
import Wave, { WAVES } from '../effects/Wave';

/** `edge` is the colour of the section above, used for the top wave. */
export default function CallToAction({ edge = 'var(--w)' }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <section className="cta" id="contact">
        <Wave className="wv t" layers={[{ d: WAVES.topEdge50, fill: edge }]} />
        <Bubbles count={14} className="drop" size={[8, 24]} duration={[5, 10]} bottom={[10, 40]} />
        <div className="wrap">
          <h2>Ready for water you can trust?</h2>
          <p>From compact home purifiers to high-capacity commercial systems, our experts will help you find the right fit for your water.</p>
          <div className="cta-a">
            <Button onClick={() => setOpen(true)} aria-haspopup="dialog">
              <span className="ic"><Download className="dl" size={19} aria-hidden="true" /></span>Download Catalogue
            </Button>
            <Button variant="glass" href="/contact">
              Get in touch<span className="ic"><ArrowUpRight className="ar" size={20} aria-hidden="true" /></span>
            </Button>
          </div>
        </div>
        <Wave className="wv b" layers={[{ d: WAVES.ctaBack, fill: '#061a45', opacity: 0.5 }, { d: WAVES.ctaFront, fill: '#061a45' }]} />
      </section>
      {open && <CatalogueModal onClose={close} />}
    </>
  );
}
