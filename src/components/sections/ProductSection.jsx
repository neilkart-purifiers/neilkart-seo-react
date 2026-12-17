import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

/** Section shell for product groups. tone="ice" gives the pale-blue background. */
export default function ProductSection({ id, tone, title, accent, text, actionLabel, children }) {
  return (
    <section className={`sec${tone === 'ice' ? ' ice' : ''}`} id={id}>
      <div className="wrap">
        <SectionHeader title={title} accent={accent} text={text}
          action={<Button href={`/products#${id}`}>{actionLabel}</Button>} />
        {children}
      </div>
    </section>
  );
}
