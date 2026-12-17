const ICONS = {
  hex: 'M20 3l15 8.7v17.6L20 38 5 29.3V11.7z',
  drop: 'M20 3c7 9 12 14 12 21a12 12 0 0 1-24 0C8 17 13 12 20 3z',
  bars: 'M6 32h6V16H6zM17 32h6V6h-6zM28 32h6V22h-6z',
  leaf: 'M8 32C8 16 18 8 33 7c0 15-8 25-23 26z',
  ring: 'M20 4a16 16 0 1 0 0 32a16 16 0 1 0 0-32zm0 8a8 8 0 1 1 0 16a8 8 0 1 1 0-16z',
  diamond: 'M20 3l15 17-15 17L5 20z',
  arc: 'M5 30A15 15 0 0 1 35 30h-8a7 7 0 0 0-14 0z',
  tri: 'M20 5l16 28H4z',
  grid: 'M6 6h12v12H6zM22 6h12v12H22zM6 22h12v12H6zM22 22h12v12H22z',
  star: 'M20 3l4 13 13 4-13 4-4 13-4-13-13-4 13-4z',
};

/** Client brand tile. Pass `logo` (an imported image) to show a real logo; otherwise a generated placeholder mark is used. */
export default function ClientLogo({ name, sector, icon = 'hex', color = '#1a8fe0', logo }) {
  return (
    <div className="cm-tile" title={name}>
      {logo ? <img className="cm-img" src={logo} alt={name} /> : (
        <>
          <svg className="cm-mark" viewBox="0 0 40 40" aria-hidden="true"><path d={ICONS[icon]} fill={color} fillRule="evenodd" /></svg>
          <span><b>{name}</b><small>{sector}</small></span>
        </>
      )}
    </div>
  );
}
