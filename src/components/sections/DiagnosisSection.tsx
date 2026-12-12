import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function DiagnosisSection() {
  const { content, locale } = useI18n();
  const { diagnosis } = content.complexity;

  return (
    <section
      id="diagnosis"
      className="layer layer--diagnosis narrative-section"
      aria-labelledby="diagnosis-title"
    >
      <div className="content-wrapper diagnosis-grid">
        <div className="diagnosis-copy">
          <Reveal>
            <p className="eyebrow">{diagnosis.eyebrow}</p>
            <h2 id="diagnosis-title">{diagnosis.title}</h2>
            <p className="lead">{diagnosis.lead}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="diagnosis-blocks">
              <article className="diagnosis-block external">
                <h3>{diagnosis.external.label}</h3>
                <p>{diagnosis.external.text}</p>
              </article>
              <article className="diagnosis-block internal">
                <h3>{diagnosis.internal.label}</h3>
                <p>{diagnosis.internal.text}</p>
              </article>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="bullet-list bullet-list--critical">
              {diagnosis.bullets.map((b, i) => (
                <li key={i}>
                  <strong>{b.highlight}</strong> {b.text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="diagnosis-visual">
          <Reveal delay={0.18}>
            <div className="diagnosis-pattern">
              <div className="diagnosis-pattern__label">
                {locale === 'es' ? 'PATRÓN: CAOS vs. MARGEN' : 'PATTERN: CHAOS vs. MARGIN'}
              </div>
              <div className="diagnosis-pattern__chart">
                <div className="diagnosis-pattern__bar diagnosis-pattern__bar--chaos">
                  <span className="diagnosis-pattern__value">{locale === 'es' ? 'Caos' : 'Chaos'}</span>
                </div>
                <div className="diagnosis-pattern__bar diagnosis-pattern__bar--margin">
                  <span className="diagnosis-pattern__value">{locale === 'es' ? 'Margen' : 'Margin'}</span>
                </div>
              </div>
              <p className="diagnosis-pattern__caption">
                {locale === 'es'
                  ? 'Automatizar un proceso ineficiente solo escala el caos. El margen aparece cuando simplificas primero.'
                  : 'Automating an inefficient process only scales chaos. Margin appears when you simplify first.'}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
