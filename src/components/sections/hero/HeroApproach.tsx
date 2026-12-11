import { Reveal } from '../../ui/Reveal';

interface HeroApproachProps {
  headline: string;
  steps: readonly string[];
  principles: readonly string[];
  ctaLabel: string;
  intakeLabel: string;
  onCTAClick: () => void;
  onOpenIntake?: () => void;
}

export function HeroApproach({
  headline,
  steps,
  principles,
  ctaLabel,
  intakeLabel,
  onCTAClick,
  onOpenIntake,
}: HeroApproachProps) {
  return (
    <section
      id="approach"
      className="hero-act hero-act--approach"
      aria-labelledby="approach-title"
    >
      <div className="hero-shell">
        <Reveal>
          <header className="hero-act__head hero-act__head--approach">
            <h2 id="approach-title" className="hero-act__title">
              {headline}
            </h2>
            <span className="hero-act__rule" aria-hidden="true" />
          </header>
        </Reveal>

        <Reveal delay={0.05}>
          <ol className="approach-steps">
            {steps.map((step, index) => (
              <li key={step} className="approach-step">
                <span className="approach-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="approach-step-text">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="approach-principles">
            {principles.map((principle) => (
              <li key={principle} className="approach-principle">
                {principle}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="hero-decision">
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary btn-hero-main"
                onClick={onCTAClick}
              >
                {ctaLabel}
              </button>
              {onOpenIntake && (
                <button
                  type="button"
                  className="btn-secondary btn-hero-intake"
                  onClick={onOpenIntake}
                >
                  {intakeLabel}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
