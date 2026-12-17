import { useReveal } from '../../hooks/useReveal';

/** Base card (.pc) that fades up when it scrolls into view. Use `className` for variants: ft, cs, w. */
export default function Card({ as: Tag = 'article', index = 0, className = '', children }) {
  const [ref, shown] = useReveal(index);
  return <Tag ref={ref} className={['pc', className, shown && 'in'].filter(Boolean).join(' ')}>{children}</Tag>;
}
