declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
let gaInitialized = false;

export function ensureAnalyticsLoaded(): void {
  if (typeof window === 'undefined' || !GA_ID || gaInitialized) return;
  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args as unknown as Record<string, unknown>);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  ensureAnalyticsLoaded();

  if (typeof window.gtag === 'function' && GA_ID) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }
}

export function trackAdmissionConversion(params: {
  source: string;
  programme?: string;
  leadId?: string;
}): void {
  if (typeof window === 'undefined') return;
  ensureAnalyticsLoaded();

  if (typeof window.gtag === 'function' && GA_ID) {
    window.gtag('event', 'generate_lead', {
      event_category: 'admissions',
      event_label: params.programme || params.source,
      lead_source: params.source,
      transaction_id: params.leadId,
    });
  }

  // Non-blocking server conversion beacon for institute reporting
  void fetch('/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      event: 'admission_enquiry_conversion',
      source: params.source,
      programme: params.programme ?? 'General',
      leadId: params.leadId,
      path: window.location.pathname,
    }),
  }).catch(() => {});
}
