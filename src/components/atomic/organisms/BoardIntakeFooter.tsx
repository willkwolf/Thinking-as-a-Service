import { CSuiteButton } from '../atoms/CSuiteButton';
import { TelemetryBadge } from '../atoms/TelemetryBadge';

export interface BoardIntakeFooterProps {
  onOpenIntake?: () => void;
  className?: string;
}

/**
 * BoardIntakeFooter: High-discretion C-Suite footer.
 * Direct translation of Axiom/Lumena closing atmosphere with confidential advisory access.
 */
export function BoardIntakeFooter({
  onOpenIntake,
  className = '',
}: BoardIntakeFooterProps) {
  return (
    <footer
      data-atomic="org-footer"
      className={`org-footer org-board-footer ${className}`.trim()}
      style={{
        borderTop: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))',
        backgroundColor: 'var(--csuite-bg-canvas, #f7f6f2)',
        color: 'var(--csuite-ink-primary, #121614)',
        padding: '6rem 2rem 4rem',
        maxWidth: '1360px',
        margin: '0 auto',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: 'var(--csuite-accent-amber, #b86400)',
                display: 'inline-block',
                borderRadius: '50%',
              }}
              aria-hidden="true"
            />
            <span style={{ fontFamily: 'var(--font-telemetry)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--csuite-ink-primary, #121614)' }}>
              Thinking as a Service
            </span>
          </div>
          <p style={{ color: 'var(--csuite-ink-secondary, #3c4640)', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: '380px', margin: 0 }}>
            Casa Matriz de investigación aplicada, epistemología de sistemas complejos y gobernanza ontológica ISO 30401. Vinculada a <strong>Boutique Digital</strong> para la consultoría de software y optimización de operaciones.
          </p>
          <TelemetryBadge label="HUB" value="RESEARCH & EPISTEMOLOGÍA" status="active" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--csuite-accent-amber, #b86400)', fontWeight: 600 }}>
            Capacidades & Ecosistema
          </span>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }} aria-label="Enlaces de capacidades">
            <span style={{ color: 'var(--csuite-ink-secondary, #3c4640)', fontSize: '0.88rem' }}>
              • Consultoría de Software (Boutique Digital)
            </span>
            <span style={{ color: 'var(--csuite-ink-secondary, #3c4640)', fontSize: '0.88rem' }}>
              • Consultoría de Operaciones (TOC & Cuellos de Botella)
            </span>
            <span style={{ color: 'var(--csuite-ink-secondary, #3c4640)', fontSize: '0.88rem' }}>
              • Knowledge: Thinking-as-a-Service (Casa Matriz)
            </span>
            <span style={{ color: 'var(--csuite-ink-secondary, #3c4640)', fontSize: '0.88rem' }}>
              • Habilitación In-Company (Supervisión Agéntica)
            </span>
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <span style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--csuite-accent-amber, #b86400)', fontWeight: 600 }}>
            Contacto Directo con Ingeniería & Operaciones
          </span>
          <p style={{ color: 'var(--csuite-ink-secondary, #3c4640)', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
            Conversa directamente con nuestro equipo técnico y de operaciones para evaluar viabilidad de arquitectura, cronogramas de entrega y modelos de asignación sin rodeos.
          </p>
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <CSuiteButton
              variant="primary"
              href="https://wa.me/573002976815?text=Hola,%20quisiera%20conversar%20con%20el%20equipo%20de%20Boutique%20Digital%20sobre%20un%20proyecto"
            >
              Contactar por WhatsApp (+57 300 297 6815)
            </CSuiteButton>
            {onOpenIntake && (
              <CSuiteButton variant="outline" onClick={onOpenIntake}>
                Solicitar Radiografía
              </CSuiteButton>
            )}
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid var(--csuite-border-subtle, rgba(18, 22, 20, 0.09))',
          paddingTop: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontFamily: 'var(--font-telemetry)',
          fontSize: '0.72rem',
          color: 'var(--csuite-ink-muted, #616d66)',
        }}
      >
        <div>
          © 2026 Boutique Digital · Casa Matriz Thinking-as-a-Service · Doctrina Zero-Tracking · Privacidad por diseño (Ley 1581 / GDPR)
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span>ISO 30401:2018 Governance</span>
          <span>Teoría de Restricciones (TOC)</span>
          <span>Human-in-the-Loop (HitL)</span>
        </div>
      </div>
    </footer>
  );
}
