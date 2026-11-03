import { EditorialIndex } from '../atoms/EditorialIndex';

export interface PaperMindTripartiteProps {
  index: string | number;
  archetypeId: string;
  title: string;
  actionSteps: string[];
  references: string[];
  backburners: string[];
  className?: string;
}

/**
 * PaperMindTripartite: Action PaperMind bounded deliverable cell.
 * Structured into: Action Steps (Verbs), References (ISO/Standards), Backburners (Paused).
 */
export function PaperMindTripartite({
  index,
  archetypeId,
  title,
  actionSteps,
  references,
  backburners,
  className = '',
}: PaperMindTripartiteProps) {
  return (
    <div
      data-atomic="mol-papermind"
      className={`mol-papermind-card playbook-papermind ${className}`.trim()}
      style={{
        backgroundColor: 'var(--csuite-bg-surface, #ffffff)',
        border: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))',
        padding: '2.2rem',
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.4rem',
        boxShadow: '0 4px 20px rgba(18, 22, 20, 0.03)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <EditorialIndex index={index} variant="amber" />
        <span
          style={{
            fontFamily: 'var(--font-telemetry)',
            fontSize: '0.72rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--csuite-ink-muted, #616d66)',
            fontWeight: 600,
          }}
        >
          {archetypeId}
        </span>
      </div>

      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.35rem',
          fontWeight: 500,
          color: 'var(--csuite-ink-primary, #121614)',
          margin: 0,
          lineHeight: 1.3,
        }}
      >
        {title}
      </h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', borderTop: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))', paddingTop: '1.2rem' }}>
        <div>
          <span className="papermind-col__badge--action" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--csuite-accent-amber, #b86400)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            Contenido Modular & Criterio Directivo
          </span>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {actionSteps.map((step, idx) => (
              <li key={idx} style={{ fontSize: '0.88rem', color: 'var(--csuite-ink-secondary, #3c4640)', paddingLeft: '1.1rem', position: 'relative', lineHeight: 1.5 }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--csuite-accent-amber, #b86400)', fontWeight: 'bold' }}>›</span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="papermind-col__badge--ref" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--csuite-ink-muted, #616d66)', display: 'block', marginBottom: '0.4rem', fontWeight: 600 }}>
            Entregables DoD (Definition of Done)
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {references.map((ref, idx) => (
              <span key={idx} style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.72rem', padding: '0.2rem 0.6rem', background: 'var(--csuite-bg-subtle, #eeece4)', color: 'var(--csuite-ink-primary, #121614)', borderRadius: '2px', border: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.08))' }}>
                {ref}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="papermind-col__badge--backburner" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--csuite-ink-muted, #616d66)', display: 'block', marginBottom: '0.3rem', fontWeight: 600 }}>
            Límites de Alcance & Restricciones
          </span>
          <div style={{ fontSize: '0.82rem', color: 'var(--csuite-ink-muted, #616d66)', fontStyle: 'italic', lineHeight: 1.4 }}>
            {backburners.join(' • ')}
          </div>
        </div>
      </div>
    </div>
  );
}
