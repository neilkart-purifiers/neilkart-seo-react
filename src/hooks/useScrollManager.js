import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Scrolls to #sections or the top on navigation, and restores the old position on back/forward. */
export function useScrollManager() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const positions = useRef({});
  const lastPath = useRef(null);

  // Declared first and as a layout effect: the listener must belong to the new page before it is scrolled,
  // or that jump to the top gets saved as the previous page's position.
  useLayoutEffect(() => {
    const save = () => { positions.current[key] = window.scrollY; };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [key]);

  useLayoutEffect(() => {
    const behavior = lastPath.current === pathname ? 'smooth' : 'instant';
    lastPath.current = pathname;
    const saved = positions.current[key];
    const target = hash && document.getElementById(hash.slice(1));
    if (type === 'POP' && saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' });
    else if (target) target.scrollIntoView({ behavior });
    else if (type !== 'POP') window.scrollTo({ top: 0, behavior });
  }, [pathname, hash, key, type]);
}
