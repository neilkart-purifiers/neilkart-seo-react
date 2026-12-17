import { useReveal } from '../../hooks/useReveal';

/** Fades its content up when scrolled into view. `index` staggers neighbours. */
export default function Reveal({ as: Tag = 'div', index = 0, className = '', children }) {
  const [ref, shown] = useReveal(index);
  return <Tag ref={ref} className={['rv', className, shown && 'in'].filter(Boolean).join(' ')}>{children}</Tag>;
}
