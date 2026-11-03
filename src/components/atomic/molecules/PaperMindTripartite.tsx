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
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '1.8rem',
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.4rem',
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
            color: 'rgba(247, 246, 242, 0.5)',
          }}
        >
          {archetypeId}
        </span>
      </div>

      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.35rem',
          fontWeight: 400,
          color: 'var(--ink-light, #f7f6f2)',
          margin: 0,
        }}
      >
        {title}
      </h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem' }}>
        <div>
          <span className="papermind-col__badge--action" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-kinetic-amber, #da840a)', display: 'block', marginBottom: '0.4rem' }}>
            Acciones Prioritarias
          </span>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {actionSteps.map((step, idx) => (
              <li key={idx} style={{ fontSize: '0.84rem', color: 'rgba(247, 246, 242, 0.85)', paddingLeft: '1rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-kinetic-amber, #da840a)' }}>›</span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="papermind-col__badge--ref" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(247, 246, 242, 0.5)', display: 'block', marginBottom: '0.3rem' }}>
            Referencias Epistémicas
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {references.map((ref, idx) => (
              <span key={idx} style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.7rem', padding: '0.15rem 0.5rem', background: 'rgba(255, 255, 255, 0.05)', color: 'rgba(247, 246, 242, 0.7)' }}>
                {ref}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="papermind-col__badge--backburner" style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(247, 246, 242, 0.35)', display: 'block', marginBottom: '0.2rem' }}>
            Iniciativas en Reserva
          </span>
          <div style={{ fontSize: '0.78rem', color: 'rgba(247, 246, 242, 0.45)', fontStyle: 'italic' }}>
            {backburners.join(' • ')}
          </div>
        </div>
      </div>
    </div>
  );
}
