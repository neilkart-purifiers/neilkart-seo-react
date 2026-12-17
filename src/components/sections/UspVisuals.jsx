import { useEffect, useState } from 'react';

/* Eight animated illustrations, one per feature. All SVG/CSS, styles live in styles/usp.css. */

export function SteelVisual() {
  return (
    <svg className="vz" viewBox="0 0 400 300" aria-hidden="true">
      <defs>
        <linearGradient id="uStl" x1="0" x2="1"><stop offset="0" stopColor="#7f93b3" /><stop offset=".25" stopColor="#eaf2ff" /><stop offset=".5" stopColor="#9db0cc" /><stop offset=".75" stopColor="#f6f9ff" /><stop offset="1" stopColor="#7387a8" /></linearGradient>
        <clipPath id="uStc"><rect x="105" y="30" width="190" height="225" rx="22" /></clipPath>
      </defs>
      <ellipse cx="200" cy="272" rx="110" ry="9" fill="rgba(0,0,0,.3)" />
      <rect x="105" y="30" width="190" height="225" rx="22" fill="url(#uStl)" />
      <g clipPath="url(#uStc)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <line key={i} x1={118 + i * 15} y1="30" x2={118 + i * 15} y2="255" stroke="rgba(10,47,117,.06)" />)}
        <g className="sh"><rect x="0" y="0" width="46" height="300" fill="rgba(255,255,255,.75)" transform="skewX(-20)" /></g>
      </g>
      <rect x="105" y="30" width="190" height="42" rx="22" fill="#0a2f75" />
      <circle cx="200" cy="150" r="40" fill="rgba(10,47,117,.9)" stroke="#8fd6ff" strokeWidth="3" />
      <path d="M182 150l12 12 24-26" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <circle key={i} className="bead" cx={135 + i * 44} cy="84" r="4" style={{ animationDelay: `${i * 0.7}s` }} />)}
      <text x="200" y="228" textAnchor="middle" fill="#0a2f75" fontSize="14" fontWeight="700">Rust-proof stainless steel</text>
    </svg>
  );
}

export function PowerVisual() {
  const tanks = [126, 182, 238];
  return (
    <svg className="vz" viewBox="0 0 400 300" aria-hidden="true">
      <defs>
        <linearGradient id="uPw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd6ff" /><stop offset="1" stopColor="#1a7fd0" /></linearGradient>
        <linearGradient id="uPm" x1="0" x2="1"><stop offset="0" stopColor="#8194b5" /><stop offset=".3" stopColor="#eef5ff" /><stop offset=".6" stopColor="#a4b6d2" /><stop offset="1" stopColor="#dfe9fa" /></linearGradient>
        <linearGradient id="uPh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3db4f2" /><stop offset="1" stopColor="#0a4aa8" /></linearGradient>
        <clipPath id="uPc">{tanks.map((x) => <rect key={x} x={x} y="112" width="36" height="104" rx="13" />)}</clipPath>
      </defs>
      <ellipse cx="200" cy="246" rx="128" ry="8" fill="rgba(0,0,0,.35)" />
      <path className="pf" d="M34 98H92V124H106" />
      {/* steel frame and header panel */}
      <path d="M106 62V238H294V62" fill="none" stroke="url(#uPm)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="100" y="34" width="200" height="62" rx="14" fill="url(#uPm)" />
      <rect x="108" y="42" width="184" height="46" rx="9" fill="url(#uPh)" />
      <text x="124" y="71" fill="#fff" fontSize="17" fontWeight="800" letterSpacing="1">NeilKart</text>
      <circle className="pg led" cx="266" cy="65" r="9" fill="#2ee887" style={{ color: '#2ee887' }} />
      <circle className="pa led" cx="266" cy="65" r="9" fill="#ffb02e" style={{ color: '#ffb02e' }} />
      {/* cartridges filling with water */}
      {tanks.map((x) => <rect key={x} x={x} y="112" width="36" height="104" rx="13" fill="rgba(255,255,255,.14)" />)}
      <g clipPath="url(#uPc)"><rect className="pw" x="126" y="112" width="148" height="104" fill="url(#uPw)" /></g>
      {tanks.map((x) => (
        <g key={x}>
          <rect x={x + 8} y="96" width="20" height="18" rx="4" fill="#dfe9fa" />
          <rect x={x} y="112" width="36" height="104" rx="13" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2" />
          <path d={`M${x + 8} 124V200`} stroke="rgba(255,255,255,.55)" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <g transform="translate(200 278)" textAnchor="middle" fontSize="14" fontWeight="700">
        <rect x="-112" y="-20" width="224" height="31" rx="15.5" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.22)" />
        <text className="pg" y="1" fill="#5df2a6">Power on · purifying</text>
        <text className="pa" y="1" fill="#ffc45e">Auto cut · unit switched off</text>
      </g>
    </svg>
  );
}

export function MaintVisual() {
  return (
    <div className="mv">
      <div className="big">40<span>%</span></div>
      <p>lower maintenance</p>
      <div className="row"><small><span>Other purifiers</span><span>100%</span></small><i style={{ '--w': '100%' }} /></div>
      <div className="row"><small><span>NeilKart</span><span>60%</span></small><i className="nk" style={{ '--w': '60%' }} /></div>
    </div>
  );
}

const MAHA = [[100, 150], [135, 118], [192, 126], [216, 162], [152, 196]];
const CG = [[300, 115], [320, 160], [294, 196]];
export function NetworkVisual() {
  const hub = [125, 192];
  return (
    <svg className="vz" viewBox="0 0 400 300" aria-hidden="true">
      <path d="M60 120L100 85L170 80L235 95L250 140L225 190L175 228L120 244L85 218L70 170Z" fill="rgba(143,214,255,.12)" stroke="rgba(143,214,255,.55)" strokeWidth="1.5" />
      <path d="M268 95L305 70L340 95L352 150L330 205L295 228L270 192L262 140Z" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
      {[...MAHA.slice(1), ...CG].map(([x, y], i) => <path key={i} className="nl" d={`M${hub[0]} ${hub[1]}Q${(hub[0] + x) / 2} ${Math.min(hub[1], y) - 40} ${x} ${y}`} style={{ animationDelay: `${i * 0.15}s` }} />)}
      {[...MAHA, ...CG].map(([x, y], i) => (
        <g key={i}><circle className="ring" cx={x} cy={y} r="7" style={{ animationDelay: `${i * 0.33}s` }} /><circle cx={x} cy={y} r="5" fill="#fff" /></g>
      ))}
      <circle cx={hub[0]} cy={hub[1]} r="9" fill="#3db4f2" stroke="#fff" strokeWidth="3" />
      <text x="125" y="216" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Pune</text>
      <text x="150" y="274" textAnchor="middle" fill="#8fd6ff" fontSize="15" fontWeight="700">Maharashtra</text>
      <text x="308" y="274" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">Chhattisgarh</text>
    </svg>
  );
}

// Scalloped edge of the registration seal, centred on 0,0.
const SEAL_EDGE = `M${Array.from({ length: 72 }, (_, i) => {
  const r = i % 2 ? 67 : 72;
  const t = (i / 72) * Math.PI * 2;
  return `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`;
}).join('L')}Z`;

/** Blueprint draws itself, fills in as a finished unit, then a registration seal lands on it. Loops. */
export function DesignVisual() {
  const [ph, setPh] = useState(0); // 0 reset, 1 drawing the blueprint, 2 filled and sealed
  useEffect(() => {
    let t;
    const run = () => {
      setPh(0);
      t = setTimeout(() => { setPh(1); t = setTimeout(() => { setPh(2); t = setTimeout(run, 3600); }, 1900); }, 150);
    };
    run();
    return () => clearTimeout(t);
  }, []);
  const P = (d, delay, cls = '') => <path className={`bpl ${cls}`} d={d} pathLength="1" style={{ '--d': delay }} />;
  const tanks = [80, 150, 220];
  const tank = (x) => `M${x} 112a25 25 0 0 1 50 0V188a25 25 0 0 1-50 0Z`;
  const body = 'M72 50H278Q290 50 290 62V228Q290 240 278 240H72Q60 240 60 228V62Q60 50 72 50Z';
  return (
    <div className={`bp ph-${ph}`}>
      <svg viewBox="0 0 400 310" aria-hidden="true">
        <defs>
          <linearGradient id="uDb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fd6ff" stopOpacity=".3" /><stop offset="1" stopColor="#1a8fe0" stopOpacity=".12" /></linearGradient>
          <linearGradient id="uDt" x1="0" x2="1"><stop offset="0" stopColor="#9fc4ec" /><stop offset=".35" stopColor="#fff" /><stop offset="1" stopColor="#7fb6e6" /></linearGradient>
          <linearGradient id="uDs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#cfe9ff" /><stop offset="1" stopColor="#6cc4f5" /></linearGradient>
          <linearGradient id="uDc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a8fe0" /><stop offset="1" stopColor="#0a2f75" /></linearGradient>
          <clipPath id="uDk"><rect className="bpwipe" x="40" y="40" width="270" height="222" /></clipPath>
          <path id="uDr" d="M0-45a45 45 0 1 1-.01 0" />
        </defs>

        <g clipPath="url(#uDk)">
          <path d={body} fill="url(#uDb)" />
          <path d="M60 72V62Q60 50 72 50H278Q290 50 290 62V72Z" fill="#1a8fe0" />
          {tanks.map((x) => <path key={x} d={tank(x)} fill="url(#uDt)" />)}
          {tanks.map((x) => <rect key={x} x={x + 14} y="134" width="22" height="40" rx="4" fill="#0a2f75" />)}
        </g>
        <rect className="bpscan" x="48" y="40" width="254" height="2.5" rx="1.25" fill="#bfe8ff" />

        {P(body, 0)}
        {P('M60 72H290', 0.15)}
        {tanks.map((x, i) => <g key={x}>{P(tank(x), 0.25 + i * 0.12)}</g>)}
        {P('M48 240H302', 0.6)}
        {P('M84 240V256H112V240M238 240V256H266V240', 0.65)}
        {P('M82 61a4 4 0 1 0 8 0a4 4 0 1 0-8 0M98 61h30', 0.65, 'bpd')}
        {P('M60 280H290M60 274V286M290 274V286', 0.7, 'bpd')}
        {P('M30 50V240M24 50H36M24 240H36', 0.7, 'bpd')}
        <text className="bpcap" x="60" y="36">NeilKart Purifier</text>

        <g transform="translate(304 208)">
          <g className="bpseal">
            <circle className="bpwave" r="71" />
            <path d="M-34 44L-48 92L-27 82L-14 100L-2 56ZM34 44L48 92L27 82L14 100L2 56Z" fill="#1a8fe0" />
            <path d={SEAL_EDGE} fill="url(#uDs)" />
            <circle r="61" fill="url(#uDc)" />
            <circle r="37" fill="none" stroke="rgba(255,255,255,.45)" />
            <g className="bpspin">
              <text fontSize="9.5" fontWeight="700" fill="#fff">
                <textPath href="#uDr" textLength="279" lengthAdjust="spacing">DESIGN REGISTERED • DESIGN REGISTERED •</textPath>
              </text>
            </g>
            <circle r="28" fill="url(#uDs)" />
            <path className="bptick" d="M-13 1l9 9 17-19" pathLength="1" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function FoodVisual() {
  return (
    <svg className="vz" viewBox="0 0 400 300" aria-hidden="true">
      <rect x="100" y="36" width="200" height="214" rx="24" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.4)" strokeWidth="2" />
      <path d="M100 74h200" stroke="rgba(255,255,255,.25)" /><rect x="170" y="52" width="60" height="8" rx="4" fill="rgba(255,255,255,.4)" />
      <path className="dr" d="M200 92l52 18v38c0 34-22 56-52 68-30-12-52-34-52-68v-38z" />
      <path className="dc" d="M176 156l17 17 34-38" />
      {[[128, 70], [272, 214], [262, 84], [136, 224]].map(([x, y], i) => <circle key={i} className="sp" cx={x} cy={y} r="3" style={{ animationDelay: `${i * 0.5}s`, transformBox: 'fill-box', transformOrigin: 'center' }} />)}
      <text x="200" y="282" textAnchor="middle" fill="#8fd6ff" fontSize="15" fontWeight="700">Food-grade cabinet</text>
    </svg>
  );
}

export function WarrantyVisual() {
  return (
    <svg className="vz" viewBox="0 0 400 300" aria-hidden="true">
      <defs><linearGradient id="uRg" x1="0" x2="1"><stop offset="0" stopColor="#1a8fe0" /><stop offset="1" stopColor="#8fd6ff" /></linearGradient></defs>
      <g transform="rotate(-90 200 142)" fill="none">
        <circle cx="200" cy="142" r="104" stroke="rgba(255,255,255,.12)" strokeWidth="14" />
        <circle cx="200" cy="142" r="74" stroke="rgba(255,255,255,.12)" strokeWidth="14" />
        <circle className="rg" cx="200" cy="142" r="104" stroke="url(#uRg)" style={{ '--c': 653.5 }} />
        <circle className="rg" cx="200" cy="142" r="74" stroke="#fff" style={{ '--c': 465, animationDelay: '.3s' }} />
      </g>
      <text x="200" y="158" textAnchor="middle" fill="#fff" fontSize="54" fontWeight="800">0</text>
      <text x="200" y="182" textAnchor="middle" fill="#b9d3f5" fontSize="13">maintenance</text>
      <circle cx="116" cy="278" r="6" fill="#8fd6ff" /><text x="130" y="283" fill="#fff" fontSize="14" fontWeight="600">2 year plan</text>
      <circle cx="228" cy="278" r="6" fill="#fff" /><text x="242" y="283" fill="#fff" fontSize="14" fontWeight="600">1 year plan</text>
    </svg>
  );
}

const PARTS = [['#e08a4b', 176], ['#b9c8dc', 196], ['#8fd6ff', 216], ['#e08a4b', 232], ['#b9c8dc', 186], ['#8fd6ff', 206], ['#e08a4b', 214], ['#b9c8dc', 224]];
export function MineralVisual() {
  const glass = 'M150 62h100l-12 170a10 10 0 0 1-10 9h-56a10 10 0 0 1-10-9z';
  return (
    <svg className="vz" viewBox="0 0 400 300" aria-hidden="true">
      <defs><linearGradient id="uMw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd6ff" /><stop offset="1" stopColor="#1a8fe0" /></linearGradient><clipPath id="uMc"><path d={glass} /></clipPath></defs>
      <path d={glass} fill="rgba(255,255,255,.08)" />
      <g clipPath="url(#uMc)">
        <rect x="140" y="100" width="120" height="150" fill="url(#uMw)" opacity=".85" />
        {PARTS.map(([c, x], i) => <circle key={i} className="mp" cx={x} cy="228" r={i % 3 === 0 ? 5 : 4} fill={c} style={{ animationDelay: `${i * 0.5}s` }} />)}
      </g>
      <path d={glass} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="3" />
      {[['#e08a4b', 'Copper-zinc', 64], ['#8fd6ff', 'Alkaline', 106]].map(([c, l, y]) => (
        <g key={l}><circle cx="22" cy={y} r="6" fill={c} /><text x="36" y={y + 5} fill="#fff" fontSize="14" fontWeight="600">{l}</text></g>
      ))}
      <text x="200" y="278" textAnchor="middle" fill="#8fd6ff" fontSize="15" fontWeight="700">Balanced, great-tasting water</text>
    </svg>
  );
}

export const VISUALS = { steel: SteelVisual, power: PowerVisual, maint: MaintVisual, network: NetworkVisual, design: DesignVisual, food: FoodVisual, warranty: WarrantyVisual, mineral: MineralVisual };
