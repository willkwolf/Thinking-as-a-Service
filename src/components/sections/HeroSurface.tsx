import { useI18n } from '../../hooks/useI18n';
import { Reveal } from '../ui/Reveal';
import { trackEvent, trackCTAClick, trackSectionView } from '../../lib/analytics';

interface HeroSurfaceProps {
  onOpenIntake?: () => void;
}

export function HeroSurface({ onOpenIntake }: HeroSurfaceProps) {
  const { content, locale } = useI18n();
  const { hero, farming, hunting } = content as any;
  
  // Use hunting variant for headline/subheadline
  const activeVariant = hunting?.hero?.activeVariant || 'A';
  const headline = hunting?.hero?.variants?.headline?.[activeVariant] || hero.title;
  const subheadline = hunting?.hero?.variants?.subheadline?.[activeVariant] || farming?.problem?.statement;
  
  // Track section view on mount
  if (typeof window !== 'undefined') {
    trackSectionView('problem', Date.now());
  }

  const handleCTAClick = () => {
    trackCTAClick('primary_hero', 'hero', '#offer');
    if (onOpenIntake) onOpenIntake();
  };

  const handleDiffClick = (competitor: string) => {
    trackEvent('differentiation_click', { competitor });
  };

  return (
    <section id="problem" className="layer layer--problem" aria-labelledby="hero-title">
      <div className="content-wrapper hero-grid">
        <div className="hero-copy">
          <Reveal>
            <div className="hero-header-line">
              <span className="eyebrow eyebrow--hero">{hero.macro}</span>
            </div>
            
            <h1 id="hero-title" className="hero-headline">{headline}</h1>
            <p className="hero-subheadline">{subheadline}</p>

            {/* Kyndryl Case / Problem Evidence */}
            <div className="hero-case-study">
              <p className="hero-case-text">{farming?.problem?.kyndrylCase}</p>
            </div>

            {/* Key Stats */}
            <div className="hero-stats">
              {farming?.problem?.stats?.map((stat: any, i: number) => (
                <div key={i} className="hero-stat">
                  <span className="hero-stat-metric">{stat.metric}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Differentiation: 3 Cards */}
            <div className="hero-differentiation" role="region" aria-label={locale === 'es' ? 'Diferenciación vs enfoques tradicionales' : 'Differentiation vs traditional approaches'}>
              <h2 className="differentiation-title">
                {locale === 'es' ? 'Por qué los enfoques tradicionales fallan' : 'Why traditional approaches fail'}
              </h2>
              <div className="differentiation-cards">
                {farming?.differentiation?.map((item: any) => (
                  <article key={item.id} className="diff-card" onClick={() => handleDiffClick(item.id)}>
                    <div className="diff-card-icon" aria-hidden="true">
                      {renderIcon(item.icon)}
                    </div>
                    <h3 className="diff-card-label">{item.label}</h3>
                    <p className="diff-card-claim">{item.claim}</p>
                    <p className="diff-card-evidence">{item.evidence}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Our Approach */}
            <div className="hero-approach">
              <h2 className="approach-title">{farming?.approach?.headline}</h2>
              <ol className="approach-steps">
                {farming?.approach?.steps?.map((step: string, i: number) => (
                  <li key={i} className="approach-step">
                    <span className="approach-step-number">{i + 1}</span>
                    <span className="approach-step-text">{step}</span>
                  </li>
                ))}
              </ol>
              <ul className="approach-principles">
                {farming?.approach?.principles?.map((p: string, i: number) => (
                  <li key={i} className="approach-principle">{p}</li>
                ))}
              </ul>
            </div>

            {/* Single CTA */}
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary btn-hero-main"
                onClick={handleCTAClick}
              >
                {hunting?.offer?.variants?.cta?.[hunting?.offer?.activeVariant || 'A'] || 'Ver cómo funciona'}
              </button>
              {onOpenIntake && (
                <button
                  type="button"
                  className="btn-secondary btn-hero-intake"
                  onClick={onOpenIntake}
                >
                  {hero.ctaIntake?.label || (locale === 'es' ? 'Solicitar Reality Audit' : 'Request Reality Audit')}
                </button>
              )}
            </div>
          </Reveal>
        </div>

        <div className="hero-visual-column">
          <Reveal delay={0.08}>
            <div className="hero-journey-panel">
              <div className="hero-journey-panel__header">
                <span className="hero-journey-panel__badge">
                  {locale === 'es' ? 'CARTOGRAFÍA DE VALOR' : 'VALUE TOPOLOGY'}
                </span>
                <span className="hero-journey-panel__telemetry">ORCHESTRATED_FLOW</span>
              </div>
              <svg viewBox="0 0 440 180" className="hero-journey-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diagrama del Viaje del Héroe: del Caos a la Simplicidad">
                {/* Left: Scattered nodes / Entangled network (Noise/Chaos) */}
                <g opacity="0.8">
                  {/* Fine connecting chaotic network lines */}
                  <line x1="40" y1="65" x2="70" y2="35" stroke="var(--line-strong)" strokeWidth="0.85" strokeDasharray="2 1.5" />
                  <line x1="40" y1="65" x2="60" y2="95" stroke="var(--line-strong)" strokeWidth="0.85" strokeDasharray="2 1.5" />
                  <line x1="70" y1="35" x2="100" y2="50" stroke="var(--line-strong)" strokeWidth="0.85" />
                  <line x1="60" y1="95" x2="95" y2="105" stroke="var(--line-strong)" strokeWidth="0.85" />
                  <line x1="100" y1="50" x2="130" y2="75" stroke="var(--line-strong)" strokeWidth="0.85" strokeDasharray="2 1.5" />
                  <line x1="95" y1="105" x2="130" y2="75" stroke="var(--line-strong)" strokeWidth="0.85" />
                  <line x1="130" y1="75" x2="150" y2="40" stroke="var(--line-strong)" strokeWidth="0.85" strokeDasharray="2 1.5" />
                  <line x1="150" y1="40" x2="175" y2="85" stroke="var(--line-strong)" strokeWidth="0.85" />
                  <line x1="130" y1="75" x2="175" y2="85" stroke="var(--line-strong)" strokeWidth="0.85" />
                  <line x1="175" y1="85" x2="60" y2="95" stroke="var(--line-strong)" strokeWidth="0.6" strokeDasharray="1 1" />
                  
                  {/* Scattered chaotic nodes */}
                  <circle cx="40" cy="65" r="2.5" fill="var(--muted)" />
                  <circle cx="70" cy="35" r="2.5" fill="var(--muted)" />
                  <circle cx="60" cy="95" r="3.5" fill="var(--danger)" />
                  <circle cx="100" cy="50" r="2.5" fill="var(--muted)" />
                  <circle cx="95" cy="105" r="3.5" fill="var(--danger)" />
                  <circle cx="130" cy="75" r="2.5" fill="var(--muted)" />
                  <circle cx="150" cy="40" r="2.5" fill="var(--muted)" />
                  <circle cx="175" cy="85" r="4" fill="var(--danger)" />
                </g>

                {/* Center: The Sword / Diagnostic Threshold Slice of Reality */}
                <g>
                  {/* Glowing lens / slice of light */}
                  <rect x="210" y="10" width="20" height="125" fill="var(--blueprint)" fillOpacity="0.12" rx="10" />
                  
                  {/* Sword blade / line of light */}
                  <line x1="220" y1="12" x2="220" y2="128" stroke="var(--blueprint)" strokeWidth="2.5" />
                  <polygon points="220,2 224,12 216,12" fill="var(--blueprint)" />
                  
                  {/* Crossguard */}
                  <line x1="208" y1="112" x2="232" y2="112" stroke="var(--blueprint)" strokeWidth="2.5" />
                  
                  {/* Grip & Hilt */}
                  <line x1="220" y1="112" x2="220" y2="126" stroke="var(--blueprint)" strokeWidth="2.5" />
                  <circle cx="220" cy="129" r="3" fill="var(--blueprint)" />
                </g>

                {/* Right: Clean, rising path (Signal/Simplicity) */}
                <g>
                  {/* Main flow line */}
                  <path d="M 220 70 C 270 70, 290 100, 330 65 C 365 30, 380 35, 405 30" stroke="var(--signal)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
                  
                  {/* Clean sequenced nodes */}
                  <circle cx="220" cy="70" r="3.5" fill="var(--blueprint)" />
                  <circle cx="330" cy="65" r="3.5" fill="var(--signal)" />
                  <circle cx="405" cy="30" r="5" fill="var(--amber)" />
                  
                  {/* Value shiny star on top of return destination */}
                  <polygon points="405,8 407,13 413,13 408,16 410,22 405,19 400,22 402,16 397,13 403,13" fill="var(--amber)" />
                </g>

                {/* High-Contrast Tufte-Inspired Annotations */}
                <text x="100" y="152" textAnchor="middle" fontFamily="var(--font-display)" fontSize="10.5" fontWeight="700" fill="var(--danger)" letterSpacing="0.05em">
                  {locale === 'es' ? '01 / EL RUIDO' : '01 / THE NOISE'}
                </text>
                <text x="100" y="165" textAnchor="middle" fontFamily="var(--font-body)" fontSize="8.5" fill="var(--muted)">
                  {locale === 'es' ? 'Complejidad sin mapa' : 'Unmapped Complexity'}
                </text>

                <text x="220" y="152" textAnchor="middle" fontFamily="var(--font-display)" fontSize="10.5" fontWeight="700" fill="var(--blueprint)" letterSpacing="0.05em">
                  {locale === 'es' ? 'UMBRAL (CEMSTWO)' : 'THRESHOLD (CEMSTWO)'}
                </text>
                <text x="220" y="165" textAnchor="middle" fontFamily="var(--font-body)" fontSize="8.5" fill="var(--muted)">
                  {locale === 'es' ? 'Descripción del sistema' : 'System Description'}
                </text>

                <text x="340" y="152" textAnchor="middle" fontFamily="var(--font-display)" fontSize="10.5" fontWeight="700" fill="var(--signal)" letterSpacing="0.05em">
                  {locale === 'es' ? '02 / SIMPLICIDAD' : '02 / SIMPLICITY'}
                </text>
                <text x="340" y="165" textAnchor="middle" fontFamily="var(--font-body)" fontSize="8.5" fill="var(--muted)">
                  {locale === 'es' ? 'Simplicidad operativa' : 'Operational Simplicity'}
                </text>
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function renderIcon(iconName: string) {
  const icons: Record<string, React.ReactElement> = {
    calendar: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    bot: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M12 11V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5" />
        <line x1="8" y1="15" x2="8" y2="19" />
        <line x1="16" y1="15" x2="16" y2="19" />
        <circle cx="9" cy="13" r="1" />
        <circle cx="15" cy="13" r="1" />
      </svg>
    ),
    briefcase: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    network: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
    gauge: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12" />
        <path d="M12 12l2 2 4-4" />
      </svg>
    ),
    video: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
    matrix: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    person: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M12 12v8M4 20c0-4 4-6 8-6s8 2 8 6" />
      </svg>
    ),
    case: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  };
  return icons[iconName] || icons.calendar;
}