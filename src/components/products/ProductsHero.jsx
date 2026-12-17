import { Link } from 'react-router-dom';
import { ArrowDownRight, Download } from 'lucide-react';
import Button from '../ui/Button';
import GradientText from '../ui/GradientText';
import { PRODUCTS, RANGES, findProduct, productsIn } from '../../data/products';
import { formatPrice } from '../../utils';
import '../../styles/products-hero.css';

// Light-coloured models, so they stand out on the dark backdrop. The middle one is shown largest.
const SHOWCASE = ['betel-ro-uv-uf-2x', 'atis-30-ro-uv', 'axle-ro-uv'].map(findProduct);

/** Opening band of the products page: headline, a three-product showcase and a way into each range. */
export default function ProductsHero({ onCatalogue }) {
  return (
    <header className="shw">
      <div className="wrap">
        <div className="shw-g">
          <div className="shw-t fi">
            <p>{PRODUCTS.length} models · Commercial and domestic</p>
            <h1>Purifiers for <GradientText>home and business.</GradientText></h1>
            <p className="shw-s">Every model with its price and specifications. Find the one that fits and enquire in a minute.</p>
            <Button variant="glass" className="shw-d" onClick={onCatalogue} aria-haspopup="dialog">
              <Download size={18} aria-hidden="true" />Download catalogue
            </Button>
          </div>

          <ul className="shw-v fi">
            {SHOWCASE.map((p) => (
              <li key={p.id}>
                <Link to={`/products/${p.id}`}>
                  <img src={p.images[0].src} alt="" />
                  <span><b>{p.series === 'ATIS' ? 'ATIS 30' : p.series}</b>{p.range === 'commercial' ? 'Commercial' : 'Domestic'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <nav className="shw-n fi" aria-label="Product ranges">
          {RANGES.map((r) => {
            const list = productsIn(r.id);
            return (
              <Link key={r.id} to={`/products#${r.id}`}>
                <span><b>{r.label}</b>{list.length} models · from {formatPrice(Math.min(...list.map((p) => p.price)))}</span>
                <i><ArrowDownRight size={20} aria-hidden="true" /></i>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
