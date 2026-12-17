import ProductSection from './ProductSection';
import ProductTile from '../products/ProductTile';
import { findProduct } from '../../data/products';

const FEATURED = ['axle-ro-uv', 'citron-ro-uv-uf', 'betel-ro-uv-uf-2x'].map(findProduct);

export default function DomesticUnits() {
  return (
    <ProductSection id="domestic" title="For your" accent="home." actionLabel="View all domestic"
      text="Compact purifiers sized for kitchens and families.">
      <div className="pgrid three">
        {FEATURED.map((p, i) => <ProductTile key={p.id} product={p} index={i} />)}
      </div>
    </ProductSection>
  );
}
