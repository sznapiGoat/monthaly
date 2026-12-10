declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Událost do dataLayer pro GTM. GTM se načte až po souhlasu s cookies (CookieConsent), do té doby událost nikam nejde. */
export function track(event: string, data: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}
