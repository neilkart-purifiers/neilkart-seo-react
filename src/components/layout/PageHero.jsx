import GradientText from '../ui/GradientText';
import '../../styles/pages.css';

/** Light, centred page heading for the service and legal pages. */
export default function PageHero({ eyebrow, title, accent, text, children }) {
  return (
    <header className="inf-h">
      <div className="wrap">
        <p className="inf-e fi">{eyebrow}</p>
        <h1 className="fi">{title} <GradientText>{accent}</GradientText></h1>
        <p className="inf-s fi">{text}</p>
        {children}
      </div>
    </header>
  );
}
