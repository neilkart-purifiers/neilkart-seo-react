import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { formatPrice } from '../../utils';
import '../../styles/products.css';

/** Clickable product card. `wide` puts the photo beside the text on large screens. */
export default function ProductTile({ product: p, index = 0, wide = false }) {
  return (
    <Reveal as="article" index={index} className="ptw">
      <Link className={`pt${wide ? ' wide' : ''}`} to={`/products/${p.id}`}>
        <span className="stage">
          <img src={p.images[0].src} alt="" loading="lazy" />
          {p.isNew && <em className="new">New</em>}
        </span>
        <span className="pt-b">
          <small>{p.series} series · {p.model}</small>
          <h3>{p.name}</h3>
          <span className="facts">{p.facts.map(([k, v]) => <span key={k}><b>{v}</b>{k}</span>)}</span>
          <span className="pt-f">
            <span className="price"><small>MRP</small>{formatPrice(p.price)}</span>
            <span className="go">View details<ArrowUpRight size={17} aria-hidden="true" /></span>
          </span>
        </span>
      </Link>
    </Reveal>
  );
}
