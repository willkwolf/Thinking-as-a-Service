export interface TelemetryBadgeProps {
  label: string;
  value: string;
  status?: 'active' | 'passive' | 'drift';
  showDot?: boolean;
  className?: string;
}

/**
 * TelemetryBadge: Monospace telemetry status badge.
 * Extracted from Axiom Research (Option Peppermint) system status indicators.
 */
export function TelemetryBadge({
  label,
  value,
  status = 'active',
  showDot = false,
  className = '',
}: TelemetryBadgeProps) {
  return (
    <div
      data-atomic="atom-telemetry-badge"
      className={`atom-telemetry-badge atom-telemetry-badge--${status} ${className}`.trim()}
    >
      {showDot && <span className="atom-telemetry-badge__dot" aria-hidden="true" />}
      <span className="atom-telemetry-badge__label">{label}:</span>
      <span className="atom-telemetry-badge__value">{value}</span>
    </div>
  );
}
