import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';

export function RiskSection() {
  const { content } = useI18n();
  const { riskPanel } = content.complexity;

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
              <div className={`risk-metric ${metric.danger ? 'risk-metric--danger' : ''}`}>
                <span className="risk-metric__value">{metric.value}</span>
                <span className="risk-metric__label">{metric.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
