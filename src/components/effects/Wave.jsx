/** Animated wave edge. `layers` = [{ d, fill, opacity }]. fill can be a colour or a CSS var like 'var(--w)'. */
export default function Wave({ className, height = 130, layers }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox={`0 0 2400 ${height}`} preserveAspectRatio="none">
        {layers.map((l, i) => <path key={i} d={l.d} style={{ fill: l.fill }} fillOpacity={l.opacity} />)}
      </svg>
    </div>
  );
}

// Reusable wave outlines
export const WAVES = {
  heroBottom: 'M0 40Q150 0 300 40T600 40 900 40 1200 40Q1350 0 1500 40T1800 40 2100 40 2400 40V90H0z',
  topEdge40: 'M0 0H2400V40Q2250 100 2100 40T1800 40 1500 40 1200 40Q1050 100 900 40T600 40 300 40 0 40z',
  topEdge50: 'M0 0H2400V50Q2250 100 2100 50T1800 50 1500 50 1200 50Q1050 100 900 50T600 50 300 50 0 50z',
  bottomA: 'M0 60Q200 10 400 60T800 60 1200 60Q1400 10 1600 60T2000 60 2400 60V130H0z',
  bottomB: 'M0 80Q150 30 300 80T600 80 900 80 1200 80Q1350 30 1500 80T1800 80 2100 80 2400 80V130H0z',
  ctaBack: 'M0 70Q150 20 300 70T600 70 900 70 1200 70Q1350 20 1500 70T1800 70 2100 70 2400 70V130H0z',
  ctaFront: 'M0 90Q200 50 400 90T800 90 1200 90Q1400 50 1600 90T2000 90 2400 90V130H0z',
};
