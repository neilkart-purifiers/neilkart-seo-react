import { Play } from 'lucide-react';
import Modal from './Modal';
import { PROMO_VIDEO, SOCIALS } from '../../data/content';
import '../../styles/video.css';

const YOUTUBE = SOCIALS.find((s) => s.icon === 'youtube').href;

/** "See how it works" player. Shows a placeholder until PROMO_VIDEO is set. */
export default function VideoModal({ onClose }) {
  return (
    <Modal onClose={onClose} className="vid">
      <h2 id="dlg-title" tabIndex={-1}>See how it works</h2>
      <div className="vd">
        {!PROMO_VIDEO && (
          <div className="vd-soon">
            <span><Play size={28} fill="currentColor" aria-hidden="true" /></span>
            <b>Our video is coming soon</b>
            <p>Until then, visit <a href={YOUTUBE} target="_blank" rel="noreferrer">our YouTube channel</a>.</p>
          </div>
        )}
        {PROMO_VIDEO.includes('/embed/') && <iframe src={PROMO_VIDEO} title="NeilKart video" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
        {PROMO_VIDEO && !PROMO_VIDEO.includes('/embed/') && <video src={PROMO_VIDEO} controls autoPlay playsInline />}
      </div>
    </Modal>
  );
}
