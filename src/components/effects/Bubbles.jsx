import { useMemo } from 'react';

const rand = (min, max) => min + Math.random() * (max - min);

/**
 * Randomly placed floating bubbles/droplets. `className` decides the look (bub, pbub, drop).
 * `bottom` = [min, max] percent start height (used by the CTA droplets).
 */
export default function Bubbles({ count = 14, className = 'bub', size = [8, 34], duration = [10, 24], bottom }) {
  const items = useMemo(() => Array.from({ length: count }, () => {
    const dur = rand(duration[0], duration[1]);
    const z = rand(size[0], size[1]);
    return { left: rand(0, 100), z, dur, delay: -rand(0, duration[1]), bottom: bottom ? rand(bottom[0], bottom[1]) : undefined };
  }), [count]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div aria-hidden="true">
      {items.map((b, i) => (
        <span key={i} className={className}
          style={{ left: `${b.left}%`, width: b.z, height: b.z, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s`, ...(b.bottom !== undefined && { bottom: `${b.bottom}%` }) }} />
      ))}
    </div>
  );
}
