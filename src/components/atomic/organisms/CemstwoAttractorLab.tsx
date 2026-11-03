import { useState } from 'react';
import { CemstwoGraph } from '../../ui/CemstwoGraph';
import { SectionIndicator } from '../atoms/SectionIndicator';
import { TelemetryBadge } from '../atoms/TelemetryBadge';
import { CSuiteButton } from '../atoms/CSuiteButton';

export interface CemstwoAttractorLabProps {
  className?: string;
}

/**
 * CemstwoAttractorLab: Interactive 7-dimension network science laboratory.
 * Fuses D3 network graph with analytical regime telemetry under Lumena C-Suite editorial styling.
 */
export function CemstwoAttractorLab({ className = '' }: CemstwoAttractorLabProps) {
  const [activeMode, setActiveMode] = useState<'equilibrium' | 'drift' | 'bifurcation'>('drift');

  return (
    <section
      id="cemstwo"
      data-atomic="org-cemstwo"
      className={`org-cemstwo-lab attractor-container ${className}`.trim()}
      style={{
        position: 'relative',
        padding: '6rem 2rem',
        maxWidth: '1360px',
        margin: '0 auto',
        borderTop: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
        <SectionIndicator label="Capítulo IV · Ciencia de Redes CEMSTWO & Dinámica de Sistemas" />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 400,
                color: 'var(--csuite-ink-primary, #121614)',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Topología de Complejidad en 7 Dimensiones
            </h2>
            <p style={{ color: 'var(--csuite-ink-secondary, #3c4640)', maxWidth: '720px', fontSize: '1rem', lineHeight: 1.6, marginTop: '0.8rem' }}>
              Mapeo formal de interdependencias organizacionales y Teoría de Restricciones (TOC): Clientes (C), Entorno (E), Misión (M), Estructura (S), Tecnología (T), Trabajo (W) y Ontología (O).
            </p>
          </div>

          <div className="network-regime-hud" style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', background: 'var(--csuite-bg-subtle, #eeece4)', padding: '0.5rem', borderRadius: '2px', border: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))' }}>
            <span style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--csuite-ink-muted, #616d66)', padding: '0 0.4rem' }}>
              RÉGIMEN SISTÉMICO:
            </span>
            <CSuiteButton
              variant={activeMode === 'equilibrium' ? 'primary' : 'outline'}
              onClick={() => setActiveMode('equilibrium')}
              className="regime-btn"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
            >
              Equilibrio
            </CSuiteButton>
            <CSuiteButton
              variant={activeMode === 'drift' ? 'primary' : 'outline'}
              onClick={() => setActiveMode('drift')}
              className="regime-btn"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
            >
              Deriva
            </CSuiteButton>
            <CSuiteButton
              variant={activeMode === 'bifurcation' ? 'primary' : 'outline'}
              onClick={() => setActiveMode('bifurcation')}
              className="regime-btn"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
            >
              Bifurcación
            </CSuiteButton>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          <TelemetryBadge label="MODULARIDAD" value="Q = 0.684" status="active" />
          <TelemetryBadge label="DENSIDAD DE RED" value="D = 0.412" status="passive" />
          <TelemetryBadge label="ENTROPÍA SISTÉMICA" value={activeMode === 'equilibrium' ? 'BAJA (0.18)' : activeMode === 'bifurcation' ? 'CRÍTICA (0.92)' : 'MEDIA (0.45)'} status="drift" showDot />
        </div>
      </div>

      <div style={{ background: 'var(--csuite-bg-surface, #ffffff)', border: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))', borderRadius: '2px', padding: '1.5rem', boxShadow: '0 4px 20px rgba(18, 22, 20, 0.03)' }}>
        <CemstwoGraph />
      </div>
    </section>
  );
}
