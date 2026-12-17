import PageHero from '../components/layout/PageHero';
import { UPDATED } from '../data/legal';

/** Renders PRIVACY or TERMS from data/legal.js as a grid of cards. */
export default function LegalPage({ page }) {
  return (
    <main id="top">
      <PageHero eyebrow={`Last updated ${UPDATED}`} title={page.title} accent={page.accent} text={page.intro} />
      <div className="wrap inf-doc">
        {page.sections.map(({ icon: Icon, title, text }) => (
          <section key={title}>
            <i aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></i>
            <h2>{title}</h2>
            {text.map((t) => <p key={t}>{t}</p>)}
          </section>
        ))}
      </div>
    </main>
  );
}
