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
    title: 'La Ilusión de Automatizar sin Mapeo Ontológico',
    description: 'Automatizar procesos rotos multiplica exponencialmente los costos de reconciliación interna y genera fricción sistémica.',
    sourceCitation: 'MIT Sloan Management Review & BCG Global AI Survey',
  },
  {
    metric: '10.2%',
    metricLabel: 'Pérdida en Margen EBITDA',
    title: 'El Drenaje Silencioso de la Complejidad No Diagnosticada',
    description: 'Las dependencias no visibles entre capas operativas y de datos consumen hasta una décima parte del margen operativo neto.',
    sourceCitation: 'Warwick Business School Complexity Index (GSI)',
  },
  {
    metric: '4.2x',
    metricLabel: 'Flujos Informales vs Organigrama',
    title: 'La Falacia Estructural de las Cajas y Líneas',
    description: 'Las decisiones críticas fluyen por redes de influencia informal que ningún organigrama corporativo estándar es capaz de registrar.',
    sourceCitation: 'Revista Latinoamericana de Psicología (CEMSTWO Network Study)',
  },
  {
    metric: 'ISO',
    metricLabel: 'Estándar 30401 Internacional',
    title: 'Gobernanza del Conocimiento y Aseguramiento Formal',
    description: 'Sistemas de gestión auditables que aseguran que el conocimiento tácito se formaliza antes de alimentar modelos de lenguaje o agentes.',
    sourceCitation: 'International Organization for Standardization (ISO 30401)',
  },
];

/**
 * EmpiricalInsightsGrid: Responsive grid of 4 inverted zinc insight modules.
 * Direct implementation of Axiom's inverted card contrast pattern (#f4f4f5).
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
        <SectionIndicator label="Capítulo II · Evidencia y Auditoría Empírica" />
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--ink-light, #f7f6f2)',
            margin: '0.5rem 0 1rem 0',
            letterSpacing: '-0.02em',
          }}
        >
          Datos contrastados frente a la narrativa de mercado.
        </h2>
        <p style={{ color: 'rgba(247, 246, 242, 0.7)', maxWidth: '680px', fontSize: '1.02rem', lineHeight: 1.6 }}>
          La complejidad organizacional no es un problema de software, sino una propiedad emergente de las redes humanas y tecnológicas.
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
