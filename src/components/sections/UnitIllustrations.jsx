import { useId } from 'react';

const useUid = () => useId().replace(/:/g, '');

/** Illustrated home purifier. colors = [from, to] gradient. */
export function DomesticUnit({ colors }) {
  const uid = useUid(); const g = `g${uid}`; const c = `c${uid}`;
  return (
    <svg viewBox="0 0 160 190" aria-hidden="true">
      <defs><linearGradient id={g} x1="0" x2="1"><stop offset="0" stopColor={colors[0]} /><stop offset="1" stopColor={colors[1]} /></linearGradient></defs>
      <ellipse cx="80" cy="176" rx="52" ry="7" fill="rgba(10,47,117,.12)" />
      <rect x="34" y="14" width="92" height="150" rx="22" fill="#fff" stroke="#c9dcf3" strokeWidth="2" />
      <path d="M34 36a22 22 0 0 1 22-22h48a22 22 0 0 1 22 22v18H34z" fill={`url(#${g})`} />
      <circle cx="108" cy="34" r="4" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="1.8s" repeatCount="indefinite" /></circle>
      <rect x="48" y="70" width="64" height="62" rx="12" fill="#eef6ff" />
      <clipPath id={c}><rect x="48" y="70" width="64" height="62" rx="12" /></clipPath>
      <g clipPath={`url(#${c})`}><g style={{ animation: 'wv 3s linear infinite' }}>
        <path d="M-40 100q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0v50h-280z" fill={`url(#${g})`} opacity=".85" />
      </g></g>
      <rect x="70" y="144" width="20" height="8" rx="3" fill="#8aa4cf" />
    </svg>
  );
}

/** Illustrated commercial plant with `tanks` (2-4) water columns. */
export function CommercialUnit({ tanks = 3 }) {
  const uid = useUid();
  const w = tanks === 2 ? 46 : tanks === 3 ? 32 : 24;
  return (
    <svg viewBox="0 0 160 190" aria-hidden="true">
      <ellipse cx="80" cy="176" rx="64" ry="7" fill="rgba(10,47,117,.12)" />
      <rect x="10" y="26" width="140" height="132" rx="16" fill="#fff" stroke="#c9dcf3" strokeWidth="2" />
      {Array.from({ length: tanks }, (_, i) => {
        const x = 22 + i * (116 / tanks + (tanks === 2 ? 20 : 10));
        const id = `m${uid}${i}`;
        return (
          <g key={i}>
            <rect x={x} y="40" width={w} height="116" rx={w / 2.4} fill="#eef6ff" stroke="#9fc4ec" strokeWidth="1.5" />
            <clipPath id={id}><rect x={x} y="40" width={w} height="116" rx={w / 2.4} /></clipPath>
            <g clipPath={`url(#${id})`}><g style={{ animation: `wv ${3 + i}s linear infinite` }}>
              <path d="M-60 80q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v90h-320z" fill="#1a8fe0" opacity=".85" transform={`translate(${x} 0)`} />
            </g></g>
          </g>
        );
      })}
      <rect x="10" y="12" width="140" height="14" rx="7" fill="#0a2f75" />
      <path d="M20 163h120" stroke="#1a8fe0" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
