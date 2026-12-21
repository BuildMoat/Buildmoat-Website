// Google Analytics integration
// Define the gtag function globally
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Initialize Google Analytics
let analyticsInitialized = false;
let analyticsEnabled = false;

export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!measurementId) {
    console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    return;
  }

  (window as any)[`ga-disable-${measurementId}`] = false;
  analyticsEnabled = true;

  if (analyticsInitialized) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    window.gtag?.("event", "page_view", {
      page_path: window.location.pathname,
      page_title: document.title,
    });
    return;
  }

  analyticsInitialized = true;

  // Add Google Analytics script to the head
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement('script');
  script2.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(script2);
};

export const disableGA = () => {
  analyticsEnabled = false;
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (measurementId) {
    (window as any)[`ga-disable-${measurementId}`] = true;
  }

  if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }

  const analyticsCookies = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name === "_ga" || name === "_gid" || name === "_gat" || name.startsWith("_ga_"));

  for (const name of analyticsCookies) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    if (window.location.hostname.endsWith("buildmoat.co.uk")) {
      document.cookie = `${name}=; Max-Age=0; Domain=buildmoat.co.uk; Path=/; SameSite=Lax`;
    }
  }
};

// Track page views - useful for single-page applications
export const trackPageView = (url: string) => {
  if (!analyticsEnabled || typeof window === 'undefined' || !window.gtag) return;
  
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId) return;
  
  // Send page_view event for SPA navigation
  window.gtag('event', 'page_view', {
    page_path: url,
    page_title: document.title
  });
};

// Track events
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  if (!analyticsEnabled || typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
