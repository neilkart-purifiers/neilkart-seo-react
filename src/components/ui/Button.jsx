import { Link } from 'react-router-dom';

/**
 * Pill button. variant: 'ghost' (outline) | 'primary' (gradient) | 'glass' (for dark backgrounds).
 * Renders a router link for "/..." hrefs, a plain link for other hrefs, and a <button> when there is no href.
 */
export default function Button({ href, variant = 'ghost', className = '', children, ...rest }) {
  const cls = ['btn', variant === 'primary' && 'p', variant === 'glass' && 'g', className].filter(Boolean).join(' ');
  if (!href) return <button type="button" className={cls} {...rest}>{children}</button>;
  if (href.startsWith('/') && !('download' in rest)) return <Link className={cls} to={href} {...rest}>{children}</Link>;
  return <a className={cls} href={href} {...rest}>{children}</a>;
}
