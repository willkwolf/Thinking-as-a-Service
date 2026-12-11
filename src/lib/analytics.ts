import posthog from 'posthog-js';

const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY || 'phc_test_key';
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com';

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    autocapture: true,
    capture_pageview: true,
    capture_pageleave: true,
    persistence: 'localStorage',
    loaded: (posthog) => {
      if (import.meta.env.DEV) {
        posthog.debug();
      }
    },
  });
  
  initialized = true;
}

export function trackEvent(event: string, properties?: Record<string, unknown>) {
  if (!initialized) initAnalytics();
  posthog.capture(event, properties);
}

export function identifyUser(userId: string, traits?: Record<string, unknown>) {
  if (!initialized) initAnalytics();
  posthog.identify(userId, traits);
}

export function resetUser() {
  if (!initialized) initAnalytics();
  posthog.reset();
}

export function trackScrollDepth(depth: number, section: string) {
  trackEvent('scroll_depth', { depth, section });
}

export function trackCTAClick(ctaName: string, location: string, destination?: string) {
  trackEvent('cta_click', { cta_name: ctaName, location, destination });
}

export function trackSectionView(section: string, timeToView?: number) {
  trackEvent('section_view', { section, time_to_view: timeToView });
}

export function trackValidatorExpand(validator: string, expanded: boolean) {
  trackEvent('validator_expand', { validator, expanded });
}

export function trackOfferInterest(unit: 'unit01' | 'unit02' | 'unit03', action: 'view' | 'cta_click' | 'expand') {
  trackEvent('offer_interest', { unit, action });
}

export function trackDifferentiationClick(competitor: string) {
  trackEvent('differentiation_click', { competitor });
}

export function trackVideoPlay(videoId: string, position?: number) {
  trackEvent('video_play', { video_id: videoId, position });
}

export function trackFormStart(formName: string) {
  trackEvent('form_start', { form_name: formName });
}

export function trackFormSubmit(formName: string, success: boolean) {
  trackEvent('form_submit', { form_name: formName, success });
}

export { posthog };