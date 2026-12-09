declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Push a structured analytics event cleanly to both GTM (dataLayer)
 * and GA4 (G-3N44YL3PL2) without dropping events if gtag hasn't hydrated yet.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      ...params,
      send_to: "G-3N44YL3PL2",
    });
  }
}
