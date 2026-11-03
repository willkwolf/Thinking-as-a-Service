import { SystemStatusHud } from '../molecules/SystemStatusHud';
import { CSuiteButton } from '../atoms/CSuiteButton';

export interface TopbarHeaderProps {
  brandTitle?: string;
  onOpenIntake?: () => void;
  className?: string;
}

/**
 * TopbarHeader: Minimalist executive header.
 * Combines firm identity with Axiom's real-time telemetry HUD and Lumena's discrete intake CTA.
 */
export function TopbarHeader({
  brandTitle = 'Thinking as a Service',
  onOpenIntake,
  className = '',
}: TopbarHeaderProps) {
  return (
    <header
      data-atomic="org-topbar"
      className={`org-topbar ${className}`.trim()}
    >
      <a href="#hero" className="org-topbar__brand">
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
        <span className="org-topbar__logo">{brandTitle}</span>
      </a>

      <nav className="org-topbar__nav" aria-label="Navegación C-Suite">
        <a href="#evidencia" className="org-topbar__link">
          ( 01 ) Evidencia
        </a>
        <a href="#cemstwo" className="org-topbar__link">
          ( 02 ) Redes CEMSTWO
        </a>
        <a href="#practicas" className="org-topbar__link">
          ( 03 ) Asesoría
        </a>
        <a href="#playbooks" className="org-topbar__link">
          ( 04 ) Entregables
        </a>
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
        <SystemStatusHud />
        <CSuiteButton
          variant="outline"
          onClick={onOpenIntake}
          style={{ padding: '0.5rem 1rem', fontSize: '0.72rem' }}
        >
          Iniciar Radiografía
        </CSuiteButton>
      </div>
    </header>
  );
}
