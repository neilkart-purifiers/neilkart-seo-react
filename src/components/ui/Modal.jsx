import { useEffect, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';
import '../../styles/modal.css';

/**
 * Dialog shell. Render it only while open, and give the heading id="dlg-title" tabIndex={-1}.
 * Changing `step` replays the content transition and moves focus to the new heading.
 */
export default function Modal({ onClose, step, className = '', children }) {
  const dialog = useRef(null);

  // The native dialog handles the focus trap, Escape, and returning focus to the opener.
  // Layout effect so close() runs before the node is removed; otherwise focus is lost.
  useLayoutEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  useEffect(() => { dialog.current.querySelector('#dlg-title')?.focus(); }, [step]);

  return (
    <dialog ref={dialog} className={`dlg ${className}`} aria-labelledby="dlg-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dlg-p">
        <button type="button" className="dlg-x" onClick={onClose} aria-label="Close"><X size={19} aria-hidden="true" /></button>
        <div className="dlg-s" key={step}>{children}</div>
      </div>
    </dialog>
  );
}
