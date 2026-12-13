import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function RiskSection() {
  const { content } = useI18n();
  const { riskPanel } = content.complexity;

  const riskIcons = {
    noise: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    structure: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
      </svg>
    ),
    value: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="6" y1="20" x2="6" y2="10" />
      </svg>
    ),
  };

  return (
    <section
      id="risk"
      className="layer layer--risk narrative-section full-bleed"
      aria-labelledby="risk-title"
    >
      <div className="content-wrapper risk-grid">
        <div className="risk-copy">
          <Reveal>
            <p className="eyebrow">{riskPanel.label}</p>
            <h2 id="risk-title">{riskPanel.title}</h2>
            <p className="risk-footnote">{riskPanel.footnote}</p>
          </Reveal>
        </div>

        <div className="risk-metrics">
          {riskPanel.metrics.map((metric, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <article className={`risk-metric ${metric.danger ? 'risk-metric--danger' : ''}`}>
                <div className="risk-metric__icon" aria-hidden="true">
                  {riskIcons[metric.label.toLowerCase().includes('ruido') ? 'noise' : 
                    metric.label.toLowerCase().includes('estructura') ? 'structure' : 'value']}
                </div>
                <div className="risk-metric__content">
                  <span className="risk-metric__value">{metric.value}</span>
                  <span className="risk-metric__label">{metric.label}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
