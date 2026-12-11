import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { trackCTAClick, trackSectionView, trackOfferInterest } from '../../lib/analytics';

export function OfferSection() {
  const { content, locale } = useI18n();
  const { farming } = content as any;
  
  if (typeof window !== 'undefined') {
    trackSectionView('offer', Date.now());
  }

  const handleUnitCTA = (unitId: string) => {
    trackCTAClick(`unit_${unitId}_cta`, 'offer', '#intake');
    trackOfferInterest(unitId as 'unit01' | 'unit02' | 'unit03', 'cta_click');
  };

  const handleUnitView = (unitId: string) => {
    trackOfferInterest(unitId as 'unit01' | 'unit02' | 'unit03', 'view');
  };

  return (
    <section id="offer" className="layer layer--offer" aria-labelledby="offer-title">
      <div className="content-wrapper">
        <Reveal>
          <header className="offer-header">
            <span className="eyebrow eyebrow--offer">{content.pricing.eyebrow}</span>
            <h2 id="offer-title" className="offer-title">{content.pricing.title}</h2>
            <p className="offer-lead">{content.pricing.lead}</p>
          </header>

          <div className="offer-units" role="list" aria-label={locale === 'es' ? 'Unidades de intervención' : 'Intervention units'}>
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
                    <span className="unit-price-label">{unit.priceLabel}</span>
                    <span className="unit-price-note">{locale === 'es' ? 'precio fijo' : 'fixed price'}</span>
                  </div>

                  <p className="unit-outcome">{unit.outcome}</p>

                  <ul className="unit-deliverables" aria-label={locale === 'es' ? 'Entregables incluidos' : 'Included deliverables'}>
                    {unit.deliverables.slice(0, 4).map((deliverable: string, i: number) => (
                      <li key={i}>{deliverable}</li>
                    ))}
                    {unit.deliverables.length > 4 && (
                      <li className="unit-deliverables-more">
                        +{unit.deliverables.length - 4} {locale === 'es' ? 'más' : 'more'}
                      </li>
                    )}
                  </ul>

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

            {/* Summary / Total row for full sequence */}
            <Reveal delay={0.24}>
              <div className="offer-summary" role="contentinfo">
                <h3>{content.pricing.summaryTitle}</h3>
                <div className="offer-summary-row">
                  <span className="offer-summary-label">{content.pricing.summaryTotal}</span>
                  <span className="offer-summary-value">
                    {locale === 'es' ? 'USD 227,500' : 'USD 227,500'}
                  </span>
                </div>
                <p className="offer-summary-note">{content.pricing.summaryNote}</p>
                <p className="offer-procurement-note">{content.pricing.procurementAsteriskNote}</p>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}