import GradientText from './GradientText';

/** Heading + optional gradient accent + subtext. Pass `action` (e.g. a Button) to place it on the right. */
export default function SectionHeader({ title, accent, text, action }) {
  const head = (
    <div>
      <h2>{title} {accent && <GradientText>{accent}</GradientText>}</h2>
      {text && <p className="sub">{text}</p>}
    </div>
  );
  return action ? <div className="hd">{head}{action}</div> : head;
}
