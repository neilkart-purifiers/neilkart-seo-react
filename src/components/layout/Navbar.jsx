import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, PhoneCall, X } from 'lucide-react';
import logo from '../../assets/logo.png';
import CallbackModal from '../ui/CallbackModal';
import ThemeToggle from '../ui/ThemeToggle';
import { useScrolled } from '../../hooks/useScrolled';
import { BRAND, NAV_LINKS } from '../../data/content';

export default function Navbar() {
  const scrolled = useScrolled(24);
  const { pathname, key } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false); // hamburger menu, tablets and phones only
  const [callbackOpen, setCallbackOpen] = useState(false);
  const closeCallback = useCallback(() => setCallbackOpen(false), []);
  const header = useRef(null);
  const burger = useRef(null);

  useEffect(() => { setMenuOpen(false); }, [key]);

  // While open: close on Escape, a tap outside, or when the window grows to the desktop layout.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); burger.current.focus(); } };
    const onPointer = (e) => { if (!header.current.contains(e.target)) setMenuOpen(false); };
    const desktop = window.matchMedia('(min-width: 1021px)');
    const onSize = () => { if (desktop.matches) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    desktop.addEventListener('change', onSize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      desktop.removeEventListener('change', onSize);
    };
  }, [menuOpen]);

  const openCallback = () => {
    // focus the burger first, so closing the dialog returns focus somewhere visible
    if (menuOpen) burger.current.focus();
    setMenuOpen(false);
    setCallbackOpen(true);
  };

  return (
    <>
      <header ref={header} className={`nav${scrolled ? ' s' : ''}${menuOpen ? ' open' : ''}`}>
        <Link className="logo" to="/" onClick={() => setMenuOpen(false)}><img src={logo} alt={BRAND.name} /></Link>
        <nav id="main-menu" className="links" aria-label="Main">
          {NAV_LINKS.map((l) => {
            const current = pathname === l.href ? 'page' : pathname.startsWith(`${l.href}/`) && 'location';
            return <Link key={l.href} to={l.href} onClick={() => setMenuOpen(false)} className={current ? 'on' : undefined} aria-current={current || undefined}>{l.label}</Link>;
          })}
          <button type="button" className="call menu-call" onClick={openCallback} aria-haspopup="dialog"><PhoneCall size={17} aria-hidden="true" />Request Callback</button>
        </nav>
        <div className="nr">
          <ThemeToggle />
          <button type="button" className="call bar-call" onClick={openCallback} aria-haspopup="dialog">Request Callback</button>
          <button ref={burger} type="button" className="burger" onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen} aria-controls="main-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>
      {callbackOpen && <CallbackModal onClose={closeCallback} />}
    </>
  );
}
