import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function InsightSection() {
  const { content, locale } = useI18n();
  const { tippingPoint, simplicityStrategy, simplicityMatrix } = content.complexity;

  const isEs = locale === 'es';

  return (
    <section
      id="insight"
      className="layer layer--insight narrative-section"
      aria-labelledby="insight-title"
    >
      <div className="content-wrapper insight-grid">
        <div className="insight-copy">
          <Reveal>
            <p className="eyebrow">{tippingPoint.eyebrow}</p>
            <h2 id="insight-title">{tippingPoint.title}</h2>
            <p className="lead">{tippingPoint.lead}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="insight-polarity">
              <article className="insight-polarity__item insight-polarity__item--good">
                <h3>{tippingPoint.good.label}</h3>
                <p>{tippingPoint.good.text}</p>
              </article>
              <article className="insight-polarity__item insight-polarity__item--bad">
                <h3>{tippingPoint.bad.label}</h3>
                <p>{tippingPoint.bad.text}</p>
              </article>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="insight-impact">
              <span className="insight-impact__badge">{isEs ? 'IMPACTO' : 'IMPACT'}</span>
              <p className="insight-impact__text">{tippingPoint.impact}</p>
            </div>
          </Reveal>
        </div>

        <div className="insight-matrix-section">
          <Reveal delay={0.18}>
            <div className="insight-matrix-header">
              <p className="eyebrow">{content.complexity.matrixHeading.eyebrow}</p>
              <h3>{content.complexity.matrixHeading.title}</h3>
            </div>

            <div className="insight-matrix" role="img" aria-label={isEs ? 'Matriz de simplicidad: 4 arquetipos en 2 ejes' : 'Simplicity matrix: 4 archetypes on 2 axes'}>
              {/* Y Axis Label */}
              <div className="matrix-y-axis">
                <span className="matrix-axis-label matrix-axis-label--high">{isEs ? 'ALTO IMPACTO' : 'HIGH IMPACT'}</span>
                <span className="matrix-axis-label matrix-axis-label--low">{isEs ? 'BAJO IMPACTO' : 'LOW IMPACT'}</span>
              </div>

              {/* Matrix Grid - 2x2 quadrants */}
              <div className="matrix-quadrants">
                {simplicityMatrix.map((archetype) => (
                  <article
                    key={archetype.id}
                    className={`matrix-quadrant matrix-quadrant--${archetype.tone}`}
                  >
                    <div className="matrix-quadrant__header">
                      <span className="matrix-quadrant__tone-badge">{archetype.tone.toUpperCase()}</span>
                      <h4 className="matrix-quadrant__name">
                        {isEs ? archetype.nameEs : archetype.name}
                      </h4>
                    </div>
                    <p className="matrix-quadrant__profile">{archetype.profile}</p>
                    <p className="matrix-quadrant__action"><strong>{isEs ? 'ACCIÓN:' : 'ACTION:'}</strong> {archetype.action}</p>
                  </article>
                ))}
              </div>

              {/* X Axis Label */}
              <div className="matrix-x-axis">
                <span className="matrix-axis-label matrix-axis-label--good">{isEs ? 'COMPLEJIDAD BUENA' : 'GOOD COMPLEXITY'}</span>
                <span className="matrix-axis-label matrix-axis-label--bad">{isEs ? 'COMPLEJIDAD MALA' : 'BAD COMPLEXITY'}</span>
              </div>

              {/* Inflection Point Indicator */}
              <div className="matrix-inflection" role="img" aria-label={isEs ? 'Punto de inflexión óptimo' : 'Optimal inflection point'} />
            </div>

            <p className="matrix-caption">
              {tippingPoint.lead}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="insight-impact">
              <span className="insight-impact__badge">{isEs ? 'IMPACTO' : 'IMPACT'}</span>
              <p className="insight-impact__text">{tippingPoint.impact}</p>
            </div>
          </Reveal>
        </div>

        <div className="insight-strategy">
          <Reveal delay={0.25}>
            <h3>{simplicityStrategy.title}</h3>
            <p className="insight-strategy__definition">{simplicityStrategy.definition}</p>
            <ul className="insight-pillars">
              {simplicityStrategy.pillars.map((pillar, i) => (
                <li key={i} className="insight-pillar">
                  <span className="insight-pillar__number">{i + 1}</span>
                  <div>
                    <strong>{pillar.title}</strong>
                    <p>{pillar.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
