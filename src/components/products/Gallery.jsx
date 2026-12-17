import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Large image with thumbnails; arrows and left/right keys move through them. */
export default function Gallery({ images, name }) {
  const [i, setI] = useState(0);
  const step = (d) => setI((n) => (n + d + images.length) % images.length);
  const current = images[i];
  const many = images.length > 1;

  return (
    <div className="gal" role="group" aria-label={`${name} photos`}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
      <div className={`stage${current.photo ? ' photo' : ''}`}>
        <img key={current.src} src={current.src} alt={`${name}: ${current.label}`} />
        <span className="cap" aria-live="polite">{current.label}</span>
        {many && (
          <>
            <button type="button" className="prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="next" onClick={() => step(1)} aria-label="Next photo"><ChevronRight size={20} aria-hidden="true" /></button>
          </>
        )}
      </div>
      {many && (
        <div className="thumbs">
          {images.map((m, n) => (
            <button type="button" key={m.src} className="stage" onClick={() => setI(n)} aria-label={`Show ${m.label}`} aria-current={n === i || undefined}>
              <img src={m.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
