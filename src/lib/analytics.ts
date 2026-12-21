// Optional Google Analytics 4 (GA4) & Search Console readiness helpers.
// Activates only when VITE_GA_MEASUREMENT_ID / VITE_GSC_VERIFICATION are provided at build time.

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
const GSC_VERIFICATION = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;

let gaInitialized = false;

export function initAnalyticsAndVerification(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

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

  // Initialize GA4 only when a real Measurement ID is supplied
  if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID.trim().length > 0 && !gaInitialized) {
    const id = GA_MEASUREMENT_ID.trim();
    if (!/^G-[A-Z0-9]+$/i.test(id)) return;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer.push(args);
      };
      window.gtag('js', new Date());
    }

    const existingScript = document.querySelector(`script[src*="gtag/js?id=${encodeURIComponent(id)}"]`);
    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(script);
    }

    window.gtag('config', id, { send_page_view: false });
    gaInitialized = true;
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function' && GA_MEASUREMENT_ID) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
      page_location: window.location.href,
    });
  }
}

export function trackConversionEvent(eventName: string, params?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function' && GA_MEASUREMENT_ID) {
    window.gtag('event', eventName, params || {});
  }
}
