// Google Tag Manager (GTM-NJNX3VRD) dataLayer helpers & Search Console verification.
// GA4 (G-0WLH9Q4FJR) is configured exclusively inside GTM — do NOT inject a separate gtag.js script here.

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const GSC_VERIFICATION = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;

let hasTrackedInitialLoad = false;

function ensureDataLayer(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
}

export function initAnalyticsAndVerification(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  ensureDataLayer();

  // Inject Google Search Console verification tag if provided via env var
  if (GSC_VERIFICATION && GSC_VERIFICATION.trim().length > 0) {
    let tag = document.querySelector('meta[name="google-site-verification"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'google-site-verification');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', GSC_VERIFICATION.trim());
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  ensureDataLayer();

  // Skip the initial render because GTM's All Pages trigger already fires on page load.
  if (!hasTrackedInitialLoad) {
    hasTrackedInitialLoad = true;
    return;
  }

  window.dataLayer.push({
    event: 'virtual_page_view',
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}

export function trackConversionEvent(eventName: string, params?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  ensureDataLayer();

  window.dataLayer.push({
    event: eventName,
    ...(params || {}),
  });
}
