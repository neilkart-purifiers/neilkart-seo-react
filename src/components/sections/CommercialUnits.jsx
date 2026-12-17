import ProductSection from './ProductSection';
import ProductTile from '../products/ProductTile';
import { productsIn } from '../../data/products';

export default function CommercialUnits() {
  return (
    <ProductSection id="commercial" tone="ice" title="For your" accent="business." actionLabel="View all commercial"
      text="Stainless steel purifiers for offices, hotels, colleges and institutions.">
      <div className="pgrid two">
        {productsIn('commercial').map((p, i) => <ProductTile key={p.id} product={p} index={i % 2} wide />)}
      </div>
    </ProductSection>
  );
}
