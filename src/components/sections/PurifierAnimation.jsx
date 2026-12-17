import TdsCounter from '../effects/TdsCounter';

const CARTRIDGE_X = Array.from({ length: 7 }, (_, i) => 221 + i * 24.5);
const GLASS = 'M468 322h64l-8 98a6 6 0 0 1-6 5h-36a6 6 0 0 1-6-5z';
const WAVE = (y) => `M-120 ${y}q30-14 60 0t60 0 60 0 60 0 60 0v100h-300z`;

/** Hero illustration: raw water -> 7 filters -> glass, with live TDS cards. */
export default function PurifierAnimation({ style }) {
  return (
    <div className="hv fi" style={style}>
      <div className="hc in">Incoming water<b>TDS 1,800</b></div>
      <div className="hc out">Purified water<TdsCounter /></div>
      <svg viewBox="0 0 560 470" aria-hidden="true">
        <defs>
          <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd6ff" /><stop offset="1" stopColor="#1a8fe0" /></linearGradient>
          <linearGradient id="hd" x1="0" x2="1"><stop offset="0" stopColor="#1a8fe0" /><stop offset="1" stopColor="#3db4f2" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd6ff" /><stop offset="1" stopColor="#1a8fe0" /></linearGradient>
          <clipPath id="tk"><rect x="10" y="30" width="112" height="132" rx="16" /></clipPath>
          <clipPath id="gl"><path d={GLASS} /></clipPath>
        </defs>

        <g className="hfl">
          <rect x="10" y="30" width="112" height="132" rx="16" fill="rgba(26,143,224,.08)" stroke="rgba(10,47,117,.35)" strokeWidth="1.5" />
          <g clipPath="url(#tk)">
            <rect x="0" y="62" width="140" height="110" fill="#6b4a26" />
            <g className="hw2"><path d={WAVE(64)} fill="#8a6030" /></g>
            <g className="hw1"><path d={WAVE(70)} fill="#7a5328" /></g>
          </g>
        </g>

        <path className="hp base" d="M122 138H160V345H208" /><path className="hp hfw a" d="M122 138H160V345H208" />
        <path className="hp base" d="M392 345H440V215H500V300" /><path className="hp hfw c" d="M392 345H440V215H500V300" />
        <circle className="hdot" r="4"><animateMotion dur="3.2s" repeatCount="indefinite" path="M122 138H160V345H208" /></circle>
        <circle className="hdot" r="4"><animateMotion dur="3.6s" begin="1s" repeatCount="indefinite" path="M392 345H440V215H500V300" /></circle>

        <g className="hfl" style={{ animationDelay: '-2s' }}>
          <rect x="208" y="240" width="184" height="210" rx="24" fill="#0a2f75" stroke="rgba(10,47,117,.6)" strokeWidth="1.5" />
          <path d="M208 264a24 24 0 0 1 24-24h136a24 24 0 0 1 24 24v26H208z" fill="url(#hd)" />
          <text x="228" y="271" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif" fontWeight="700" fontSize="17">NeilKart</text>
          <circle cx="372" cy="265" r="5" fill="#fff"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite" /></circle>
          <g>
            {CARTRIDGE_X.map((x, i) => (
              <g key={x}>
                <rect className="hcart" x={x} y="304" width="18" height="108" rx="9" />
                <rect className="hlit" style={{ animationDelay: `${i * 0.55}s` }} x={x} y="304" width="18" height="108" rx="9" />
              </g>
            ))}
          </g>
          <text x="300" y="437" textAnchor="middle" fill="#b9d3f5" fontSize="11" fontFamily="DM Sans,sans-serif">7-stage purification</text>
        </g>

        <rect x="494" y="296" width="12" height="9" rx="3" fill="#0a2f75" />
        <line className="hdrip" x1="500" y1="308" x2="500" y2="372" />
        <path d={GLASS} fill="rgba(26,143,224,.07)" />
        <g clipPath="url(#gl)"><rect className="hfill" x="460" y="326" width="80" height="100" fill="url(#wt)" /></g>
        <path d={GLASS} fill="none" stroke="rgba(10,47,117,.55)" strokeWidth="2" />
        <text x="500" y="458" textAnchor="middle" fill="#52668a" fontSize="12" fontFamily="DM Sans,sans-serif">Pure water</text>
      </svg>
    </div>
  );
}
