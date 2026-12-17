import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import logo from '../../assets/logo.png';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../ui/icons';
import { BRAND, FOOTER_COLUMNS, SOCIALS } from '../../data/content';

const SOCIAL_ICONS = { instagram: InstagramIcon, facebook: FacebookIcon, youtube: YoutubeIcon };

function FooterColumn({ title, links, children }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>{links.map(({ label, href, icon: Icon }) => {
        const body = Icon ? <><Icon size={17} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span></> : label;
        const cls = Icon ? 'ft-ic' : undefined;
        return <li key={label}>{href.startsWith('/') ? <Link className={cls} to={href}>{body}</Link> : <a className={cls} href={href}>{body}</a>}</li>;
      })}</ul>
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="fl" to="/"><img src={logo} alt={BRAND.name} /></Link>
            <p style={{ color: '#a9c3ea', maxWidth: '23em', margin: '18px 0 0', fontSize: 15 }}>{BRAND.description}</p>
            <div className="soc">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer"><Icon /></a>;
              })}
            </div>
          </div>
          {FOOTER_COLUMNS.map((c) => <FooterColumn key={c.title} {...c} />)}
          <FooterColumn title="Locate us" links={[
            { icon: Phone, label: BRAND.phone, href: `tel:${BRAND.tel}` },
            { icon: Mail, label: BRAND.email, href: `mailto:${BRAND.email}` },
            { icon: MapPin, label: BRAND.address, href: '/contact' },
          ]} />
        </div>
        <div className="big" aria-hidden="true">{BRAND.name}</div>
      </div>
      <div className="fb">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span><Link to="/privacy">Privacy</Link> &nbsp;·&nbsp; <Link to="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
