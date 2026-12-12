import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { scrollToSection } from '../../lib/scrollToSection';

export function CloseSection({ onOpenIntake }: { onOpenIntake?: () => void }) {
  const { content, locale } = useI18n();
  const { footer } = content;

  const handleCloseCTA = () => {
    if (onOpenIntake) {
      onOpenIntake();
      return;
    }
    scrollToSection('offer');
  };

  return (
    <section
      id="close"
      className="layer layer--close narrative-section"
      aria-labelledby="close-title"
    >
      <div className="content-wrapper close-grid">
        <div className="close-copy">
          <Reveal>
            <p className="eyebrow">{footer.eyebrow}</p>
            <h2 id="close-title">{footer.title}</h2>
            <p className="lead">{footer.lead}</p>
          </Reveal>
        </div>

        <div className="close-cta">
          <Reveal delay={0.14}>
            <div className="close-cta__card">
              <p className="close-cta__text">
                {locale === 'es'
                  ? 'Solicita un diagnóstico de complejidad para identificar cuellos de botella sistémicos.'
                  : 'Request a complexity diagnosis to identify systemic bottlenecks.'}
              </p>
              <button
                type="button"
                className="btn-primary btn-close-main"
                onClick={handleCloseCTA}
              >
                {footer.ctaLabel}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
