// Animated hero artwork for the About page: a water drop with moving waves,
// a ring of seven stage lights, ripples and rising bubbles. Pure SVG + CSS.
const STAGES = Array.from({ length: 7 }, (_, i) => {
  const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
  return { x: 250 + 218 * Math.cos(a), y: 250 + 218 * Math.sin(a), i };
});
const WAVE = 'M0 300q62.5-26 125 0t125 0 125 0 125 0 125 0 125 0 125 0 125 0V520H0z';
const BUBBLES = [[205, 6, 0], [262, 9, 1.4], [300, 5, 2.6], [232, 7, 3.4], [278, 4, 0.8]];

export default function AboutVisual() {
  return (
    <svg className="abw" viewBox="0 0 500 500" role="img" aria-label="Animated illustration of a water drop surrounded by seven purification stage lights">
      <defs>
        <linearGradient id="abw-w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a6e2ff" /><stop offset="1" stopColor="#1a8fe0" /></linearGradient>
        <linearGradient id="abw-w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5cc3f7" stopOpacity=".9" /><stop offset="1" stopColor="#0d57c2" /></linearGradient>
        <linearGradient id="abw-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset="1" stopColor="#fff" stopOpacity=".05" /></linearGradient>
        <radialGradient id="abw-glow"><stop offset="0" stopColor="#3db4f2" stopOpacity=".55" /><stop offset="1" stopColor="#3db4f2" stopOpacity="0" /></radialGradient>
        <clipPath id="abw-clip"><path d="M250 70C250 70 130 210 130 300a120 120 0 0 0 240 0C370 210 250 70 250 70z" /></clipPath>
      </defs>

      <circle cx="250" cy="260" r="235" fill="url(#abw-glow)" />
      {[0, 1, 2].map((i) => <circle key={i} className="abw-rip" cx="250" cy="250" r="150" style={{ animationDelay: `${i * 1.7}s` }} />)}

      <g className="abw-orbit">
        <circle cx="250" cy="250" r="218" className="abw-ring" />
        {STAGES.map((s) => <circle key={s.i} className="abw-dot" cx={s.x} cy={s.y} r="9" style={{ animationDelay: `${s.i * 0.6}s` }} />)}
      </g>

      <g className="abw-float">
        <path d="M250 70C250 70 130 210 130 300a120 120 0 0 0 240 0C370 210 250 70 250 70z" fill="url(#abw-g)" />
        <g clipPath="url(#abw-clip)">
          <g className="abw-lvl">
            <path className="abw-wv b" d={WAVE} fill="url(#abw-w2)" transform="translate(0 14)" />
            <path className="abw-wv a" d={WAVE} fill="url(#abw-w1)" />
            {BUBBLES.map(([x, r, d]) => <circle key={x} className="abw-bub" cx={x} cy="410" r={r} style={{ animationDelay: `${d}s` }} />)}
          </g>
        </g>
        <path d="M250 70C250 70 130 210 130 300a120 120 0 0 0 240 0C370 210 250 70 250 70z" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2.5" />
        <path d="M171 292c2-34 22-70 46-104" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="7" strokeLinecap="round" />
        <circle cx="168" cy="330" r="4.5" fill="#fff" fillOpacity=".75" />
      </g>

      {[[70, 120, 0], [440, 170, 1], [410, 430, 2], [88, 400, .6]].map(([x, y, d]) => (
        <path key={x} className="abw-sp" d={`M${x} ${y - 9}v18M${x - 9} ${y}h18`} style={{ animationDelay: `${d * 0.8}s` }} />
      ))}
    </svg>
  );
}
