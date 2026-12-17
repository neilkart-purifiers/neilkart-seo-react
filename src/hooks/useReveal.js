import { useEffect, useRef, useState } from 'react';

/** Returns [ref, shown]. `shown` flips to true (slightly staggered by index) when the element scrolls into view. */
export function useReveal(index = 0) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let timer;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        timer = setTimeout(() => setShown(true), (index % 4) * 110);
        io.disconnect();
      }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [index]);
  return [ref, shown];
}
