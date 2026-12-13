import { useState } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { trackCTAClick, trackOfferInterest } from '../../lib/analytics';

interface OfferSectionProps {
  onOpenIntake?: () => void;
}

type Region = 'usa' | 'canada' | 'latam';

export function OfferSection({ onOpenIntake }: OfferSectionProps) {
  const { content, locale } = useI18n();
  const { farming } = content as any;
  const [region, setRegion] = useState<Region>('latam');
  const isEs = locale === 'es';
  const pricing = content.pricing;
  const regionData = pricing.regions[region];

  const handleUnitCTA = (unitId: string) => {
    trackCTAClick(`unit_${unitId}_cta`, 'offer', '#intake');
    trackOfferInterest(unitId as 'unit01' | 'unit02' | 'unit03', 'cta_click');
    onOpenIntake?.();
  };

  const handleUnitView = (unitId: string) => {
    trackOfferInterest(unitId as 'unit01' | 'unit02' | 'unit03', 'view');
  };

  return (
    <section id="offer" className="layer layer--offer narrative-section" aria-labelledby="offer-title">
      <div className="content-wrapper">
        <Reveal>
          <header className="offer-header">
            <span className="eyebrow eyebrow--offer">{pricing.eyebrow}</span>
            <h2 id="offer-title" className="offer-title">{pricing.title}</h2>
            <p className="offer-lead">{pricing.lead}</p>

            <div className="offer-region-selector" role="group" aria-label={isEs ? 'Seleccione su región' : 'Select your region'}>
              <span className="offer-region-label">{pricing.regionLabel}</span>
              <div className="offer-region-chips">
                {Object.entries(pricing.regions).map(([key, data]) => (
                  <button
                    key={key}
                    type="button"
                    className={`offer-region-chip ${region === key ? 'active' : ''}`}
                    onClick={() => setRegion(key as Region)}
                    aria-pressed={region === key}
                  >
                    {data.name}
                  </button>
                ))}
              </div>
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="offer-units" role="list" aria-label={isEs ? 'Unidades de intervención' : 'Intervention units'}>
            {farming?.offer?.units?.map((unit: any, index: number) => (
              <article
                key={unit.id}
                className="unit-card"
                role="listitem"
                onMouseEnter={() => handleUnitView(unit.id)}
              >
                <Reveal delay={index * 0.08}>
                  <div className="unit-card-header">
                    <span className="unit-number">{unit.number}</span>
                    <h3 className="unit-name">{unit.name}</h3>
                    <span className="unit-duration">{unit.duration}</span>
                  </div>

                  <div className="unit-price">
                    <span className="unit-price-label">
                      {unit.id === 'unit01' ? 'USD 28,500' :
                       unit.id === 'unit02' ? 'USD 79,000' :
                       'USD 120,000'}
                    </span>
                    <span className="unit-price-note">{isEs ? 'precio fijo' : 'fixed price'}</span>
                  </div>

                  <p className="unit-outcome">{unit.outcome}</p>

                  <ul className="unit-deliverables" aria-label={isEs ? 'Entregables incluidos' : 'Included deliverables'}>
                    {unit.deliverables.slice(0, 5).map((deliverable: string, i: number) => (
                      <li key={i}>{deliverable}</li>
                    ))}
                    {unit.deliverables.length > 5 && (
                      <li className="unit-deliverables-more">
                        +{unit.deliverables.length - 5} {isEs ? 'más' : 'more'}
                      </li>
                    )}
                  </ul>

                  <div className="unit-focus">
                    <span className="unit-focus__label">{isEs ? 'Foco:' : 'Focus:'}</span>
                    <span className="unit-focus__text">{regionData.focusTitle}</span>
                  </div>

                  <div className="unit-principles">
                    {farming?.approach?.principles?.map((p: string, i: number) => (
                      <span key={i} className="unit-principle-tag">{p}</span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn-primary btn-unit-cta"
                    onClick={() => handleUnitCTA(unit.id)}
                  >
                    {unit.ctaLabel}
                  </button>
                </Reveal>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="region-focus-panel">
            <h3>{regionData.focusTitle}</h3>
            <p>{regionData.focusText}</p>
          </div>
        </Reveal>

        {/* Summary / Total row for full sequence */}
        <Reveal delay={0.24}>
          <div className="offer-summary">
            <h3>{content.pricing.summaryTitle}</h3>
            <div className="offer-summary-row">
              <span className="offer-summary-label">{content.pricing.summaryTotal}</span>
              <span className="offer-summary-value">USD 227,500</span>
            </div>
            <p className="offer-summary-note">{content.pricing.summaryNote}</p>
            <p className="offer-procurement-note">{content.pricing.procurementAsteriskNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
