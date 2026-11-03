import { FactInsightCard, type FactInsightCardProps } from '../molecules/FactInsightCard';
import { SectionIndicator } from '../atoms/SectionIndicator';

export interface EmpiricalInsightsGridProps {
  insights?: FactInsightCardProps[];
  className?: string;
}

const DEFAULT_INSIGHTS: FactInsightCardProps[] = [
  {
    metric: '67%',
    metricLabel: 'Iniciativas IA Sin Retorno',
    title: 'Diagnóstico Formal y Mapeo de Restricciones (TOC)',
    description: 'El 67% de iniciativas de automatización fracasan por falta de diagnóstico formal. Mapeamos dependencias organizacionales mediante marcos teóricos no lineales y Teoría de Restricciones para decisiones estructurales de alta certidumbre.',
    sourceCitation: 'Casa Matriz Thinking-as-a-Service · Epistemología no lineal',
  },
  {
    metric: '10.2%',
    metricLabel: 'EBITDA Drag Mitigado',
    title: 'Auditoría Adversarial y Validación Rigurosa',
    description: 'Marcos de auditoría adversarial y validación rigurosa de tecnologías emergentes antes de comprometer capital, infraestructura o reputación comercial.',
    sourceCitation: 'Warwick Complexity Index & Protocolos Adversariales TaaS',
  },
  {
    metric: 'HitL',
    metricLabel: 'Human-in-the-Loop',
    title: 'Monitoreo Continuo y Gobernanza de Vanguardia',
    description: 'Monitoreo continuo de modelos de vanguardia, taxonomías de riesgo operativo, soberanía de datos y directrices de cumplimiento estricto.',
    sourceCitation: 'Taxonomía de Riesgo Agéntico & Soberanía de Datos',
  },
  {
    metric: 'ISO',
    metricLabel: 'Estándar 30401',
    title: 'Formalización de Conocimiento Organizacional',
    description: 'Sistemas de gestión que garantizan que el conocimiento tácito se formaliza en contratos rigurosos antes de comprometer infraestructura o modelos de lenguaje.',
    sourceCitation: 'International Organization for Standardization (ISO 30401)',
  },
];

/**
 * EmpiricalInsightsGrid: Responsive grid of 4 C-Suite Lumena insight modules.
 * Articulates Pillar 03: Applied Research & Systems Thinking from Thinking-as-a-Service.
 */
export function EmpiricalInsightsGrid({
  insights = DEFAULT_INSIGHTS,
  className = '',
}: EmpiricalInsightsGridProps) {
  return (
    <section
      id="evidencia"
      data-atomic="org-insights"
      className={`org-insights-section insights-section ${className}`.trim()}
      style={{ padding: '6rem 2rem', maxWidth: '1360px', margin: '0 auto' }}
    >
      <div style={{ marginBottom: '3rem' }}>
        <SectionIndicator label="Capítulo II · Pilar 03 · Investigación Aplicada & Pensamiento Sistémico" />
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--csuite-ink-primary, #121614)',
            margin: '0.5rem 0 1rem 0',
            letterSpacing: '-0.02em',
          }}
        >
          Generación de Conocimiento (Knowledge / Research & Analytics)
        </h2>
        <p style={{ color: 'var(--csuite-ink-secondary, #3c4640)', maxWidth: '820px', fontSize: '1.02rem', lineHeight: 1.6 }}>
          Esta capacidad se articula formalmente desde nuestra Casa Matriz, <strong>Thinking-as-a-Service</strong>. Desde allí investigamos modelos de frontera, dinámica de sistemas complejos y protocolos de evaluación empírica para blindar las decisiones tecnológicas contra el hype comercial y la obsolescencia técnica.
        </p>
      </div>

      <div className="org-insights-grid">
        {insights.map((insight, idx) => (
          <FactInsightCard key={idx} {...insight} />
        ))}
      </div>
    </section>
  );
}
