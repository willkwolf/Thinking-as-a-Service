import { useI18n } from '../../hooks/useI18n';
import { trackCTAClick } from '../../lib/analytics';
import { scrollToSection } from '../../lib/scrollToSection';
import { Reveal } from '../ui/Reveal';

interface HookSectionProps {
  onOpenIntake?: () => void;
}

export function HookSection({ onOpenIntake }: HookSectionProps) {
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
    trackCTAClick('primary_hero', 'hook', '#offer');
    scrollToSection('offer');
  };

  return (
    <section
      id="hook"
      className="layer layer--hook narrative-section"
      aria-labelledby="hook-title"
    >
      <div className="content-wrapper hook-grid">
        <div className="hook-copy">
          <Reveal>
            <div className="hook-header-line">
              <span className="eyebrow eyebrow--hook">{hero.macro}</span>
            </div>

            <h1 id="hook-title" className="hook-headline">
              {headline}
            </h1>
            <p className="hook-subheadline">{subheadline}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="hook-case-study">
              <p className="hook-case-text">{farming.problem.kyndrylCase}</p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="hook-stats">
              {farming.problem.stats.map((stat) => (
                <div key={stat.metric} className="hook-stat">
                  <span className="hook-stat-metric">{stat.metric}</span>
                  <span className="hook-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="hook-cta">
              <button
                type="button"
                className="btn-primary btn-hook-main"
                onClick={handleCTAClick}
              >
                {ctaLabel}
              </button>
              {onOpenIntake && (
                <button
                  type="button"
                  className="btn-secondary btn-hook-intake"
                  onClick={onOpenIntake}
                >
                  {intakeLabel}
                </button>
              )}
            </div>
          </Reveal>
        </div>

        <div className="hook-visual">
          <Reveal delay={0.08}>
            <div className="hook-topology">
              <div className="hook-topology__badge">
                {hero.topology?.badge || 'Cartografía de valor'}
              </div>
              <div className="hook-topology__telemetry">
                {hero.topology?.telemetry || 'Flujo orquestado'}
              </div>
              <div className="hook-topology__stage" role="img" aria-label={hero.topology?.ariaLabel}>
                {/* Static SVG placeholder for topology - lazy loaded below */}
                <svg viewBox="0 0 640 300" className="hook-topology__svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="hook-glow" x="-40%" y="-40%" width="180%" height="180%">
                      <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#b08d3e" flood-opacity="0.32"/>
                    </filter>
                  </defs>
                  <rect x="320" y="22" width="20" height="216" rx="10" fill="#b08d3e" fill-opacity="0.1" filter="url(#hook-glow)"/>
                  <line x1="320" y1="18" x2="320" y2="232" stroke="#163c26" stroke-width="2.4" stroke-linecap="round"/>
                  <polygon points="320,8 325,22 315,22" fill="#163c26"/>
                  <line x1="307" y1="212" x2="333" y2="212" stroke="#163c26" stroke-width="2.4" stroke-linecap="round"/>
                  <line x1="320" y1="212" x2="320" y2="230" stroke="#163c26" stroke-width="2.4"/>
                  <circle cx="320" cy="234" r="3" fill="#163c26"/>
                  <path d="M 320 150 C 372 148 408 120 462 106 C 512 94 552 66 600 52" fill="none" stroke="#163c26" stroke-width="2.6" stroke-linecap="round"/>
                  <circle cx="320" cy="150" r="3.6" fill="#b08d3e"/>
                  <circle cx="390" cy="132" r="2.5" fill="#163c26"/>
                  <circle cx="462" cy="106" r="3.2" fill="#163c26"/>
                  <circle cx="532" cy="80" r="2.7" fill="#163c26"/>
                  <circle cx="600" cy="52" r="5.4" fill="#94691e"/>
                  <polygon points="600,28 602.2,33.2 608,33.8 603.6,37.6 604.8,43.4 600,40.2 595.2,43.4 596.4,37.6 592,33.8 597.8,33.2" fill="#94691e"/>
                  <g opacity="0.55">
                    <line x1="62" y1="70" x2="96" y2="46" stroke="#163c26" stroke-width="0.9" stroke-dasharray="3 4"/>
                    <line x1="62" y1="70" x2="82" y2="118" stroke="#163c26" stroke-width="0.9"/>
                    <line x1="62" y1="70" x2="124" y2="82" stroke="#163c26" stroke-width="0.9"/>
                    <circle cx="62" cy="70" r="2.4" fill="#525c56" fill-opacity="0.6"/>
                    <circle cx="96" cy="46" r="3.1" fill="#525c56" fill-opacity="0.6"/>
                    <circle cx="82" cy="118" r="2.2" fill="#525c56" fill-opacity="0.6"/>
                    <circle cx="124" cy="82" r="3.6" fill="#525c56" fill-opacity="0.6"/>
                  </g>
                </svg>
              </div>
              <ul className="hook-topology__legend">
                <li className="hook-topology__legend-item hook-topology__legend-item--noise">
                  <span className="hook-topology__legend-overline">01 / El ruido</span>
                  <span className="hook-topology__legend-label">Complejidad sin mapa</span>
                </li>
                <li className="hook-topology__legend-item hook-topology__legend-item--threshold">
                  <span className="hook-topology__legend-overline">Umbral (CEMSTWO)</span>
                  <span className="hook-topology__legend-label">Descripción del sistema</span>
                </li>
                <li className="hook-topology__legend-item hook-topology__legend-item--signal">
                  <span className="hook-topology__legend-overline">02 / Simplicidad</span>
                  <span className="hook-topology__legend-label">Simplicidad operativa</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
