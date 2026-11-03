export interface EditorialIndexProps {
  index: string | number;
  variant?: 'light' | 'dark' | 'amber';
  className?: string;
}

/**
 * EditorialIndex: Parenthesized typographic index (e.g., "( 01 )").
 * Core structural wayfinding primitive from Lumena Partners.
 */
export function EditorialIndex({
  index,
  variant = 'light',
  className = '',
}: EditorialIndexProps) {
  const formatted = typeof index === 'number' 
    ? `( ${String(index).padStart(2, '0')} )` 
    : index.startsWith('(') ? index : `( ${index} )`;

  return (
    <span
      data-atomic="atom-editorial-index"
      className={`atom-editorial-index atom-editorial-index--${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      {formatted}
    </span>
  );
}
