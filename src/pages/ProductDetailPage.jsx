import { useCallback, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, BedDouble, Building2, Check, ChevronRight, CookingPot, Droplets, GraduationCap, House, PartyPopper, Phone, Hotel } from 'lucide-react';
import Gallery from '../components/products/Gallery';
import ProductTile from '../components/products/ProductTile';
import CallToAction from '../components/sections/CallToAction';
import Button from '../components/ui/Button';
import EnquiryModal from '../components/ui/EnquiryModal';
import { BRAND } from '../data/content';
import { RANGES, findProduct, productsIn } from '../data/products';
import { formatPrice } from '../utils';
import '../styles/products.css';

const APP_ICONS = { office: Building2, college: GraduationCap, hotel: Hotel, banquet: PartyPopper, home: House, flat: BedDouble, kitchen: CookingPot, cooler: Droplets };

function ProductDetail({ product: p }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const range = RANGES.find((r) => r.id === p.range);
  const siblings = productsIn(p.range);
  const at = siblings.indexOf(p);
  const related = [1, 2, 3].map((n) => siblings[(at + n) % siblings.length]);

  return (
    <main className="pdp" id="top">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/products">Products</Link><ChevronRight size={14} aria-hidden="true" />
          <Link to={`/products#${range.id}`}>{range.label}</Link><ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{p.name}</span>
        </nav>

        <div className="pd">
          <Gallery images={p.images} name={p.name} />
          <div className="pd-i">
            <p className="kicker">{p.series} series{p.isNew && <em className="new">New</em>}</p>
            <h1>{p.name}</h1>
            <p className="model">Model no. {p.model}</p>
            <p className="sum">{p.summary}</p>
            {p.note && <p className="note">{p.note}</p>}
            <p className="price lg"><small>MRP</small>{formatPrice(p.price)}</p>
            <div className="facts">{p.facts.map(([k, v]) => <span key={k}><b>{v}</b>{k}</span>)}</div>
            <ul className="ticks">{p.highlights.map((h) => <li key={h}><Check size={17} strokeWidth={2.5} aria-hidden="true" />{h}</li>)}</ul>
            <div className="pd-a">
              <Button variant="primary" onClick={() => setOpen(true)} aria-haspopup="dialog">Enquire now<ArrowRight size={18} aria-hidden="true" /></Button>
              <Button href={`tel:${BRAND.tel}`}><Phone size={17} aria-hidden="true" />{BRAND.phone}</Button>
            </div>
          </div>
        </div>

        <section className="blk">
          <h2>Specifications</h2>
          <div>
            <table className="spec">
              <tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
            </table>
            <h3>Filtration</h3>
            <ol className="flow">{p.filters.map((f) => <li key={f}>{f}</li>)}</ol>
          </div>
        </section>

        <section className="blk">
          <h2>Applications</h2>
          <ul className="apps">
            {p.applications.map((a) => {
              const Icon = APP_ICONS[a.icon];
              return <li key={a.title}><Icon size={26} strokeWidth={1.5} aria-hidden="true" /><h3>{a.title}</h3><p>{a.text}</p></li>;
            })}
          </ul>
        </section>

        <section className="rel">
          <div className="hd"><h2>You may also like</h2><Button href={`/products#${range.id}`}>All {range.label.toLowerCase()} models</Button></div>
          <div className="pgrid three">{related.map((r, i) => <ProductTile key={r.id} product={r} index={i} />)}</div>
        </section>
      </div>

      <CallToAction />
      {open && <EnquiryModal product={p} onClose={close} />}
    </main>
  );
}

export default function ProductDetailPage() {
  const product = findProduct(useParams().id);
  if (!product) return <Navigate to="/products" replace />;
  return <ProductDetail key={product.id} product={product} />;
}
