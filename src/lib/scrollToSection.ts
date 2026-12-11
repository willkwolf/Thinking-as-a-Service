/**
 * Scroll to a section by DOM id, honoring the user's reduced-motion preference.
 */
export function scrollToSection(id: string): void {
  if (typeof document === 'undefined') return;

  const element = document.getElementById(id);
  if (!element) return;

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}
