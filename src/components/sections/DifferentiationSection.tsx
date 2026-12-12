import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function DifferentiationSection() {
  const { content, locale } = useI18n();
  const { differentiation } = content.farming;

  return (
    <section
      id="differentiation"
      className="layer layer--differentiation narrative-section"
      aria-labelledby="differentiation-title"
    >
      <div className="content-wrapper differentiation-grid">
        <div className="differentiation-copy">
          <Reveal>
            <p className="eyebrow">{locale === 'es' ? 'CONTRASTE COMPETITIVO' : 'COMPETITIVE CONTRAST'}</p>
            <h2 id="differentiation-title">{content.farming.differentiationTitle}</h2>
          </Reveal>
        </div>

        <div className="differentiation-cards">
          {differentiation.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="diff-card">
                <span className="diff-card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="diff-card-label">{item.label}</h3>
                <p className="diff-card-claim">{item.claim}</p>
                <p className="diff-card-evidence">{item.evidence}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
