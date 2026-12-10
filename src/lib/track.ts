declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// Na webu je značka Google z GA4 (GTM-P8RKC6FG), ne kontejner GTM: rozumí jen příkazům gtag, ne objektům { event }.
// gtag musí do dataLayer vložit objekt arguments, pole by značka ignorovala.
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- parametry jen pro typ, předává se objekt arguments
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Událost do GA4. Značka se načte až po souhlasu s cookies (CookieConsent), do té doby událost nikam nejde. */
export function track(event: string, params: Record<string, unknown> = {}) {
  gtag("event", event, params);
}
