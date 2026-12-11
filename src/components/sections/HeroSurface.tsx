import { useI18n } from '../../hooks/useI18n';
import { trackCTAClick } from '../../lib/analytics';
import { scrollToSection } from '../../lib/scrollToSection';
import { HeroApproach } from './hero/HeroApproach';
import { HeroDifferentiation } from './hero/HeroDifferentiation';
import { HeroIntro } from './hero/HeroIntro';
import './hero/HeroSurface.css';

interface HeroSurfaceProps {
  onOpenIntake?: () => void;
}

export function HeroSurface({ onOpenIntake }: HeroSurfaceProps) {
  const { content, locale } = useI18n();
  const { hero, farming, hunting } = content;

  const activeVariant = hunting?.hero?.activeVariant || 'A';
  const headline =
    hunting?.hero?.variants?.headline?.[activeVariant] || hero.title;
  const subheadline =
    hunting?.hero?.variants?.subheadline?.[activeVariant] ||
    farming?.problem?.statement;
  const ctaLabel =
    hunting?.offer?.variants?.cta?.[hunting?.offer?.activeVariant || 'A'] ||
    (locale === 'es' ? 'Ver cómo funciona' : 'See how it works');
  const intakeLabel =
    hero.ctaIntake?.label ||
    (locale === 'es' ? 'Solicitar Reality Audit' : 'Request Reality Audit');

  const handleCTAClick = () => {
    trackCTAClick('primary_hero', 'hero', '#offer');
    scrollToSection('offer');
  };

  return (
    <section id="problem" className="hero-surface" aria-labelledby="hero-title">
      <HeroIntro
        macro={hero.macro}
        headline={headline}
        subheadline={subheadline}
        caseStudy={farming.problem.kyndrylCase}
        stats={farming.problem.stats}
        topology={hero.topology}
      />

      <HeroDifferentiation
        title={farming.differentiationTitle}
        items={farming.differentiation}
      />

      <HeroApproach
        headline={farming.approach.headline}
        steps={farming.approach.steps}
        principles={farming.approach.principles}
        ctaLabel={ctaLabel}
        intakeLabel={intakeLabel}
        onCTAClick={handleCTAClick}
        onOpenIntake={onOpenIntake}
      />
    </section>
  );
}
