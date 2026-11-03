import { AttractorCanvas } from '../atoms/AttractorCanvas';
import { SectionIndicator } from '../atoms/SectionIndicator';
import { CSuiteButton } from '../atoms/CSuiteButton';

export interface HeroMonumentalProps {
  headline?: string;
  subtext?: string;
  onOpenIntake?: () => void;
  className?: string;
}

/**
 * HeroMonumental: Monumental viewport section with full strange attractor background physics.
 * Synthesis of Axiom's 164px Funnel Display headline with Lumena's high-contrast editorial positioning.
 */
export function HeroMonumental({
  headline = 'Deje de automatizar el caos. Automatice el margen.',
  subtext = 'Diagnóstico con enfoque sistémico y reducción de complejidad para directores generales y comités de inversión antes de escalar inversión en Inteligencia Artificial. No vendemos software: auditamos la red real de decisiones.',
  onOpenIntake,
  className = '',
}: HeroMonumentalProps) {
  return (
    <section
      id="iceberg-surface"
      data-atomic="org-hero"
      className={`org-hero-monumental ${className}`.trim()}
    >
      <div className="org-hero-monumental__canvas-container" aria-hidden="true">
        <AttractorCanvas particleCount={140} mode="drift" interactive={true} />
      </div>

      <div className="org-hero-monumental__content">
        <div className="hero-header-line" style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          <SectionIndicator label="Capítulo I · Superficie Ejecutiva · Diseño Organizacional y Ciencia de Redes" />
          <span className="hero-category-tag telemetry-badge" data-variant="amber">
            Categoría: Auditoría Pre-IA / C-Suite Advisory
          </span>
        </div>

        <h1 className="org-hero-monumental__headline" id="hero-title">
          {headline}
        </h1>

        <div className="org-hero-monumental__subbar">
          <p className="org-hero-monumental__subtext subcopy">
            {subtext}
          </p>

          <div className="cta-row hero-cta-row" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <CSuiteButton variant="primary" onClick={onOpenIntake} className="btn-hero-intake">
              Iniciar Radiografía (~14 Días)
            </CSuiteButton>
            <CSuiteButton variant="outline" href="#evidencia">
              Ver Evidencia Experimental
            </CSuiteButton>
          </div>
        </div>

        <div className="hero-proof-strip" style={{ display: 'flex', gap: '2.5rem', marginTop: '2rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.25rem', flexWrap: 'wrap' }}>
          <div className="hero-proof-item" style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span className="hero-proof-metric" style={{ fontFamily: 'var(--font-telemetry)', color: 'var(--accent-kinetic-amber)', fontSize: '1.15rem', fontWeight: 600 }}>10.2%</span>
            <span className="hero-proof-label" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.75rem', color: 'rgba(247, 246, 242, 0.6)', textTransform: 'uppercase' }}>EBITDA Drag Estimado [Warwick/GSI]</span>
          </div>
          <div className="hero-proof-item" style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span className="hero-proof-metric" style={{ fontFamily: 'var(--font-telemetry)', color: 'var(--accent-kinetic-amber)', fontSize: '1.15rem', fontWeight: 600 }}>74%</span>
            <span className="hero-proof-label" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.75rem', color: 'rgba(247, 246, 242, 0.6)', textTransform: 'uppercase' }}>Fricción en Capas Informales [BCG/MIT]</span>
          </div>
        </div>
      </div>
    </section>
  );
}
