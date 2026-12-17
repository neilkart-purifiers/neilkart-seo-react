import { useEffect, useRef } from 'react';
import { formatNumber } from '../../utils';

/**
 * Looping TDS read-out synced to the 8s purifier animation (1,800 -> 80 -> back).
 * Updates the DOM node directly so it doesn't re-render React every frame.
 */
export default function TdsCounter({ prefix = 'TDS ' }) {
  const ref = useRef(null);
  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = ((now - t0) / 1000) % 8;
      let v;
      if (p < 1) v = 1800;
      else if (p < 5.4) v = 1800 - 1720 * (1 - Math.pow(1 - (p - 1) / 4.4, 3));
      else if (p < 7.6) v = 80;
      else v = 80 + 1720 * ((p - 7.6) / 0.4);
      if (ref.current) ref.current.textContent = prefix + formatNumber(v) + (p >= 5.4 && p < 7.6 ? ' · Pure' : '');
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefix]);
  return <b ref={ref}>{prefix}1,800</b>;
}
