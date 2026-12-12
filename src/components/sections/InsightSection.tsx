import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function InsightSection() {
  const { content } = useI18n();
  const { tippingPoint, simplicityStrategy } = content.complexity;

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
              <span className="insight-impact__badge">IMPACTO</span>
              <p className="insight-impact__text">{tippingPoint.impact}</p>
            </div>
          </Reveal>
        </div>

        <div className="insight-strategy">
          <Reveal delay={0.18}>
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
