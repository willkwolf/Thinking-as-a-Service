import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function ApproachSection() {
  const { content, locale } = useI18n();
  const { approach } = content.farming;
  const isEs = locale === 'es';

  return (
    <section
      id="approach"
      className="layer layer--approach narrative-section"
      aria-labelledby="approach-title"
    >
      <div className="content-wrapper approach-grid">
        <div className="approach-copy">
          <Reveal>
            <p className="eyebrow">{isEs ? 'METODOLOGÍA' : 'METHODOLOGY'}</p>
            <h2 id="approach-title">{approach.headline}</h2>
            <p className="approach-lead">
              {isEs
                ? 'Un proceso estructurado de tres fases para validar, rediseñar y gobernar antes de automatizar.'
                : 'A structured three-phase process to validate, redesign, and govern before automating.'}
            </p>
          </Reveal>
        </div>

        <div className="approach-timeline">
          {approach.steps.map((step, index) => (
            <Reveal key={step} delay={index * 0.08}>
              <article className="approach-step">
                <div className="approach-step__marker">
                  <span className="approach-step__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="approach-step__dot" aria-hidden="true" />
                  {index < approach.steps.length - 1 && <span className="approach-step__connector" aria-hidden="true" />}
                </div>
                <div className="approach-step__content">
                  <h3 className="approach-step__title">{step}</h3>
                  <p className="approach-step__detail">
                    {isEs
                      ? getStepDetailEs(index)
                      : getStepDetailEn(index)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="approach-principles">
          <Reveal delay={0.14}>
            <h3>{isEs ? 'PRINCIPIOS' : 'PRINCIPLES'}</h3>
            <ul className="approach-principle-list">
              {approach.principles.map((p, i) => (
                <li key={i} className="approach-principle">
                  <span className="approach-principle__bullet" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function getStepDetailEs(index: number): string {
  const details = [
    'Sprint analítico de 2 semanas: entrevistas, shadowing, minería de procesos y mapeo CEMSTWO. Entregable: Grafo Snapshot + Playbook de Poda.',
    'Piloto de 8 semanas en flujo crítico: rediseño de traspasos, modelo responsabilidad humano-IA, configuración y validación en entorno real.',
    'Institucionalización de 12 semanas: marco gobernanza IA, scorecard salud operacional, registro deriva, transferencia capacidad interna.'
  ];
  return details[index] || '';
}

function getStepDetailEn(index: number): string {
  const details = [
    '2-week analytical sprint: interviews, shadowing, process mining, CEMSTWO mapping. Deliverable: Graph Snapshot + Pruning Playbook.',
    '8-week pilot in critical flow: handoff redesign, human-AI responsibility model, configuration & validation in live environment.',
    '12-week institutionalization: AI governance framework, operational health scorecard, drift registry, internal capacity transfer.'
  ];
  return details[index] || '';
}
