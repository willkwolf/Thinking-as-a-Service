export interface FactInsightCardProps {
  metric: string;
  metricLabel: string;
  title: string;
  description: string;
  sourceCitation: string;
  className?: string;
}

/**
 * FactInsightCard: High-contrast empirical evidence module.
 * Direct translation of Axiom's inverted zinc card (#f4f4f5 / bg-zinc-100)
 * displaying rigorous operational metrics and academic citations.
 */
export function FactInsightCard({
  metric,
  metricLabel,
  title,
  description,
  sourceCitation,
  className = '',
}: FactInsightCardProps) {
  return (
    <div
      data-atomic="mol-insight"
      className={`mol-fact-card insight-card ${className}`.trim()}
    >
      <div className="mol-fact-card__top">
        <div className="mol-fact-card__metric">{metric}</div>
        <div className="mol-fact-card__metric-label">{metricLabel}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <h4 className="mol-fact-card__title">{title}</h4>
        <p className="mol-fact-card__desc">{description}</p>
      </div>

      <div className="mol-fact-card__source">
        {sourceCitation}
      </div>
    </div>
  );
}
