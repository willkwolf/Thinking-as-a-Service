export interface SectionIndicatorProps {
  label: string;
  className?: string;
}

/**
 * SectionIndicator: Architectural layer marker with rule line.
 */
export function SectionIndicator({ label, className = '' }: SectionIndicatorProps) {
  return (
    <div
      data-atomic="atom-section-indicator"
      className={`atom-section-indicator ${className}`.trim()}
    >
      {label}
    </div>
  );
}
