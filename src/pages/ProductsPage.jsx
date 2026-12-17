import { useCallback, useState } from 'react';
import ProductsHero from '../components/products/ProductsHero';
import ProductTile from '../components/products/ProductTile';
import CallToAction from '../components/sections/CallToAction';
import MarketplaceCta from '../components/sections/MarketplaceCta';
import CatalogueModal from '../components/ui/CatalogueModal';
import SectionHeader from '../components/ui/SectionHeader';
import { RANGES, productsIn } from '../data/products';
import '../styles/products.css';

export default function ProductsPage() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <main className="pls" id="top">
      <ProductsHero onCatalogue={() => setOpen(true)} />

      {RANGES.map((r) => {
        const wide = r.id === 'commercial';
        return (
          <section key={r.id} id={r.id} className={`pls-s${wide ? '' : ' alt'}`}>
            <div className="wrap">
              <SectionHeader title={r.title} accent={r.accent} text={r.text} />
              <div className={`pgrid ${wide ? 'two' : 'three'}`}>
                {productsIn(r.id).map((p, i) => <ProductTile key={p.id} product={p} index={i % (wide ? 2 : 3)} wide={wide} />)}
              </div>
            </div>
          </section>
        );
      })}

      <MarketplaceCta edge="var(--ice)" />
      <CallToAction edge="var(--ice)" />
      {open && <CatalogueModal onClose={close} />}
    </main>
  );
}
