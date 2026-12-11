/**
 * Privacy-preserving telemetry boundary.
 *
 * The published privacy policy (legal/privacidad.md) guarantees that this site
 * does not use analytics trackers, cookies, or third-party profiling. These
 * helpers are intentionally no-ops so existing instrumentation call sites stay
 * explicit without collecting any data.
 *
 * Do not reintroduce a third-party tracker here without updating the privacy
 * policy and implementing prior, informed consent.
 */

type EventProperties = Record<string, unknown>;

export function initAnalytics(): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackEvent(_event: string, _properties?: EventProperties): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function identifyUser(_userId: string, _traits?: EventProperties): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function resetUser(): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackScrollDepth(_depth: number, _section: string): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackCTAClick(_ctaName: string, _location: string, _destination?: string): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackSectionView(_section: string, _timeToView?: number): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackValidatorExpand(_validator: string, _expanded: boolean): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackOfferInterest(
  _unit: 'unit01' | 'unit02' | 'unit03',
  _action: 'view' | 'cta_click' | 'expand',
): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackDifferentiationClick(_competitor: string): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackVideoPlay(_videoId: string, _position?: number): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackFormStart(_formName: string): void {
  // Intentionally no-op. See legal/privacidad.md.
}

export function trackFormSubmit(_formName: string, _success: boolean): void {
  // Intentionally no-op. See legal/privacidad.md.
}
