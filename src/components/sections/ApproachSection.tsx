import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function ApproachSection() {
  const { content, locale } = useI18n();
  const { approach } = content.farming;

  return (
    <section
      id="approach"
      className="layer layer--approach narrative-section"
      aria-labelledby="approach-title"
    >
      <div className="content-wrapper approach-grid">
        <div className="approach-copy">
          <Reveal>
            <p className="eyebrow">{locale === 'es' ? 'METODOLOGÍA' : 'METHODOLOGY'}</p>
            <h2 id="approach-title">{approach.headline}</h2>
          </Reveal>
        </div>

        <div className="approach-steps">
          {approach.steps.map((step, index) => (
            <Reveal key={step} delay={index * 0.06}>
              <article className="approach-step">
                <span className="approach-step__number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="approach-step__title">{step}</h3>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="approach-principles">
          <Reveal delay={0.14}>
            <h3>{locale === 'es' ? 'PRINCIPIOS' : 'PRINCIPLES'}</h3>
            <ul className="approach-principle-list">
              {approach.principles.map((p, i) => (
                <li key={i} className="approach-principle">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
