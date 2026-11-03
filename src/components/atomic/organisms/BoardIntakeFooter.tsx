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
      className={`org-footer ${className}`.trim()}
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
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
                backgroundColor: 'var(--accent-kinetic-amber, #da840a)',
                display: 'inline-block',
                borderRadius: '50%',
              }}
              aria-hidden="true"
            />
            <span style={{ fontFamily: 'var(--font-telemetry)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Thinking as a Service
            </span>
          </div>
          <p style={{ color: 'rgba(247, 246, 242, 0.65)', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: '380px', margin: 0 }}>
            Consultoría estratégica C-Suite y asesoría de juntas directivas en reducción de complejidad sistémica, ciencia de redes y gobernanza ontológica ISO 30401.
          </p>
          <TelemetryBadge label="PROTOCOLO" value="DISCRECIÓN EJECUTIVA" status="active" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-kinetic-amber, #da840a)' }}>
            Navegación Arquitectónica
          </span>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }} aria-label="Enlaces de pie de página">
            <a href="#hero" style={{ color: 'rgba(247, 246, 242, 0.75)', textDecoration: 'none', fontSize: '0.88rem' }}>
              ( 01 ) Superficie Ejecutiva
            </a>
            <a href="#evidencia" style={{ color: 'rgba(247, 246, 242, 0.75)', textDecoration: 'none', fontSize: '0.88rem' }}>
              ( 02 ) Evidencia y Auditoría Empírica
            </a>
            <a href="#practicas" style={{ color: 'rgba(247, 246, 242, 0.75)', textDecoration: 'none', fontSize: '0.88rem' }}>
              ( 03 ) Prácticas de Asesoría C-Suite
            </a>
            <a href="#cemstwo" style={{ color: 'rgba(247, 246, 242, 0.75)', textDecoration: 'none', fontSize: '0.88rem' }}>
              ( 04 ) Laboratorio de Redes Complejas
            </a>
            <a href="#playbooks" style={{ color: 'rgba(247, 246, 242, 0.75)', textDecoration: 'none', fontSize: '0.88rem' }}>
              ( 05 ) Entregables Action PaperMind
            </a>
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <span style={{ fontFamily: 'var(--font-telemetry)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-kinetic-amber, #da840a)' }}>
            Canal de Admisión y Radiografía
          </span>
          <p style={{ color: 'rgba(247, 246, 242, 0.65)', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
            Procesamos solicitudes de radiografía organizacional bajo acuerdos de estricta confidencialidad (NDA bilateral).
          </p>
          <CSuiteButton variant="primary" onClick={onOpenIntake}>
            Agendar Sesión de Diagnóstico (~14 Días)
          </CSuiteButton>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontFamily: 'var(--font-telemetry)',
          fontSize: '0.72rem',
          color: 'rgba(247, 246, 242, 0.45)',
        }}
      >
        <div>
          © {new Date().getFullYear()} Thinking as a Service. Todos los derechos reservados. Estándar ISO 30401.
        </div>
        <div>
          Dirección Científica: Dr. Andrés López Astudillo, PhD.
        </div>
      </div>
    </footer>
  );
}
