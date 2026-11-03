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
 * Fuses D3 network graph with Axiom's attractor telemetry indicators and dynamic HUD controls.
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
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, width: '320px', height: '160px', opacity: 0.25, pointerEvents: 'none' }}>
        <canvas className="attractor-canvas" style={{ width: '100%', height: '100%' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
        <SectionIndicator label="Capítulo IV · Ciencia de Redes CEMSTWO" />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 400,
                color: 'var(--ink-light, #f7f6f2)',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Topología de Complejidad en 7 Dimensiones
            </h2>
            <p style={{ color: 'rgba(247, 246, 242, 0.7)', maxWidth: '640px', fontSize: '1rem', lineHeight: 1.6, marginTop: '0.8rem' }}>
              Mapeo de interdependencias organizacionales: Clientes (C), Entorno (E), Misión (M), Estructura (S), Tecnología (T), Trabajo (W) y Ontología (O).
            </p>
          </div>

          <div className="attractor-hud" style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', background: 'rgba(255, 255, 255, 0.04)', padding: '0.4rem', borderRadius: '2px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <span style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', color: 'rgba(247, 246, 242, 0.65)', padding: '0 0.4rem' }}>
              ATTRACTOR FIELD:
            </span>
            <CSuiteButton
              variant={activeMode === 'equilibrium' ? 'primary' : 'outline'}
              onClick={() => setActiveMode('equilibrium')}
              className="attractor-btn"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
            >
              Equilibrio
            </CSuiteButton>
            <CSuiteButton
              variant={activeMode === 'drift' ? 'primary' : 'outline'}
              onClick={() => setActiveMode('drift')}
              className="attractor-btn"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.7rem' }}
            >
              Deriva
            </CSuiteButton>
            <CSuiteButton
              variant={activeMode === 'bifurcation' ? 'primary' : 'outline'}
              onClick={() => setActiveMode('bifurcation')}
              className="attractor-btn"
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

      <div style={{ background: 'rgba(12, 12, 13, 0.8)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '2px', padding: '1rem' }}>
        <CemstwoGraph />
      </div>
    </section>
  );
}
