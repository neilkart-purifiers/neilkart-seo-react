/**
 * Endless horizontal marquee. Pauses while the pointer is over the row.
 * items: array of React nodes. reverse: scroll direction. duration: seconds per loop.
 */
export default function Marquee({ items, reverse = false, duration = 40, label }) {
  const half = [...items, ...items];       // each half is wider than most screens
  const all = [...half, ...half];          // two identical halves -> seamless -50% loop
  return (
    <div className={`cm-row${reverse ? ' rev' : ''}`} role="group" aria-label={label}>
      <div className="cm-track" style={{ animationDuration: `${duration}s` }}>
        {all.map((node, i) => (
          <div key={i} className="cm-item" aria-hidden={i >= items.length ? true : undefined}>{node}</div>
        ))}
      </div>
    </div>
  );
}
