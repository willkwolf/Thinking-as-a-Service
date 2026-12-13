import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { scrollToSection } from '../../lib/scrollToSection';

export function CloseSection({ onOpenIntake }: { onOpenIntake?: () => void }) {
  const { content, locale } = useI18n();
  const { footer, complexity } = content;
  const isEs = locale === 'es';
  const { simplicityMatrix } = complexity;

  const handleCloseCTA = () => {
    if (onOpenIntake) {
      onOpenIntake();
      return;
    }
    scrollToSection('offer');
  };

  return (
    <section
      id="close"
      className="layer layer--close narrative-section"
      aria-labelledby="close-title"
    >
      <div className="content-wrapper close-grid">
        <div className="close-copy">
          <Reveal>
            <p className="eyebrow">{footer.eyebrow}</p>
            <h2 id="close-title">{footer.title}</h2>
            <p className="lead">{footer.lead}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="close-matrix" role="img" aria-label={isEs ? 'Mini matriz de simplicidad' : 'Mini simplicity matrix'}>
              <div className="close-matrix__axes">
                <span className="close-matrix__y-label">{isEs ? 'IMPACTO' : 'IMPACT'}</span>
                <span className="close-matrix__x-label">{isEs ? 'COMPLEJIDAD' : 'COMPLEXITY'}</span>
              </div>
              <div className="close-matrix__quadrants">
                {simplicityMatrix.map((archetype) => (
                  <article
                    key={archetype.id}
                    className={`close-matrix__quadrant close-matrix__quadrant--${archetype.tone}`}
                  >
                    <span className="close-matrix__name">
                      {isEs ? archetype.nameEs : archetype.name}
                    </span>
                    <span className="close-matrix__tone">{archetype.tone.toUpperCase()}</span>
                  </article>
                ))}
              </div>
              <div className="close-matrix__inflection" role="img" aria-label={isEs ? 'Punto de inflexión' : 'Inflection point'} />
            </div>
          </Reveal>
        </div>

        <div className="close-cta">
          <Reveal delay={0.14}>
            <div className="close-cta__card">
              <p className="close-cta__text">
                {isEs
                  ? 'Solicita un diagnóstico de complejidad para identificar cuellos de botella sistémicos.'
                  : 'Request a complexity diagnosis to identify systemic bottlenecks.'}
              </p>
              <button
                type="button"
                className="btn-primary btn-close-main"
                onClick={handleCloseCTA}
              >
                {footer.ctaLabel}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
