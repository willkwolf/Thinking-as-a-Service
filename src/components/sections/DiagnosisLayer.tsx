import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { ComplexityExposureExplorer } from '../ui/ComplexityExposureExplorer';
import { StepComparison } from '../ui/StepComparison';
import { AgentTerminal } from '../ui/AgentTerminal';

interface DiagnosisLayerProps {
  onOpenIntake?: () => void;
}

export function DiagnosisLayer({ onOpenIntake }: DiagnosisLayerProps) {
  const { content, locale } = useI18n();
  const { diagnosis } = content.complexity;

  return (
    <section id="iceberg-diagnosis" className="layer layer--diagnosis" aria-labelledby="diagnosis-title">
      <div className="content-wrapper narrow">
        <Reveal>
          <p className="eyebrow">{diagnosis.eyebrow}</p>
          <h2 id="diagnosis-title">{diagnosis.title}</h2>
          <p className="lead">{diagnosis.lead}</p>
        </Reveal>

        <div className="split-grid complexity-blocks" style={{ marginTop: '2.5rem' }}>
          <Reveal delay={0.08}>
            <article className="complexity-block clean-col">
              <h3>{diagnosis.external.label}</h3>
              <p>{diagnosis.external.text}</p>
            </article>
          </Reveal>
          <Reveal delay={0.12}>
            <article className="complexity-block clean-col clean-col--danger">
              <h3>{diagnosis.internal.label}</h3>
              <p>{diagnosis.internal.text}</p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <ul className="bullet-list bullet-list--critical" style={{ marginTop: '3.5rem' }}>
            {diagnosis.bullets.map((b) => (
              <li key={b.text}>
                <strong>{b.highlight}</strong> {b.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="content-wrapper" style={{ marginTop: '3.5rem' }}>
        <Reveal delay={0.18}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span className="eyebrow" style={{ color: 'var(--blueprint-text, #705315)' }}>
              {locale === 'es' ? 'PATRÓN COMPARATIVO REUTILIZABLE' : 'REUSABLE COMPARATIVE PATTERN'}
            </span>
            <h3 style={{ fontFamily: 'var(--font-display, serif)', fontSize: '1.6rem', marginTop: '0.25rem' }}>
              {locale === 'es' ? 'Desglose Paso a Paso: Caos vs. Margen' : 'Step-by-Step Breakdown: Chaos vs. Margin'}
            </h3>
          </div>
          <StepComparison />
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ textAlign: 'center', margin: '3.5rem 0 1rem' }}>
            <span className="eyebrow" style={{ color: 'var(--signal, #163c26)' }}>
              {locale === 'es' ? 'LABORATORIO DE TELEMETRÍA AGÉNTICA' : 'AGENT TELEMETRY LABORATORY'}
            </span>
            <h3 style={{ fontFamily: 'var(--font-display, serif)', fontSize: '1.6rem', marginTop: '0.25rem' }}>
              {locale === 'es' ? 'Consola de Diagnóstico Sistémico en Tiempo Real' : 'Real-Time Systemic Diagnostic Console'}
            </h3>
          </div>
          <AgentTerminal />
        </Reveal>

        <div style={{ marginTop: '3.5rem' }}>
          <Reveal delay={0.22}>
            <ComplexityExposureExplorer onOpenIntake={onOpenIntake} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
