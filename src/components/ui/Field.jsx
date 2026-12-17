/** Labelled input with a leading icon. Use as="textarea" for long text; `wide` spans both columns of .ff. */
export default function Field({ label, icon: Icon, as: Tag = 'input', wide = false, ...rest }) {
  return (
    <label className={wide ? 'w' : undefined}>
      <span>{label}{!rest.required && <small> (optional)</small>}</span>
      <span className="in"><Tag {...rest} /><Icon aria-hidden="true" /></span>
    </label>
  );
}

export const PHONE_RULES = { type: 'tel', autoComplete: 'tel', pattern: '[0-9+\\(\\)\\s\\-]{7,20}', title: 'Enter a valid phone number' };
