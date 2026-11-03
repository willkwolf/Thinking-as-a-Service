import { TelemetryBadge } from '../atoms/TelemetryBadge';

export interface SystemStatusHudProps {
  fieldState?: string;
  observationMode?: string;
  systemDrift?: string;
  className?: string;
}

/**
 * SystemStatusHud: Real-time telemetry monitoring bar.
 * Reconstructed from Axiom Research / Option Peppermint header telemetry specifications.
 */
export function SystemStatusHud({
  fieldState = 'ACTIVE',
  observationMode = 'PASSIVE',
  systemDrift = 'DETECTED',
  className = '',
}: SystemStatusHudProps) {
  return (
    <div
      data-atomic="mol-telemetry"
      className={`mol-system-status-hud ${className}`.trim()}
      role="status"
      aria-label="System Telemetry Status"
    >
      <TelemetryBadge label="AX-FIELD / STATE" value={fieldState} status="active" showDot />
      <TelemetryBadge label="OBSERVATION MODE" value={observationMode} status="passive" />
      <TelemetryBadge label="SYSTEM DRIFT" value={systemDrift} status="drift" />
    </div>
  );
}
