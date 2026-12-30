// Shared helpers for the /landing/web-app ad page: ad attribution, phone check, GTM events.

export const WEB3FORMS_ACCESS_KEY = "f5543978-3e6a-486b-8d3a-69fea2f8023f"; // public by design, see ContactForm.tsx

export const PHONE_MAIN = { display: "+91 70121 51014", tel: "+917012151014" };
export const PHONE_SECOND = { display: "97466 55279", tel: "+919746655279" };
export const WHATSAPP_BASE = "https://wa.me/917012151014";

export function whatsappLink(interest: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(`Hi, I'm interested in ${interest}.`)}`;
}

const ATTRIBUTION_KEY = "lp-attribution";
const TRACKED = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"];

// Ad clicks arrive with ?utm_* and a click id. Keep the first set for the
// session so the lead still carries it after a reload or a long scroll.
export function readAttribution(): Record<string, string> {
  const found: Record<string, string> = {};
  try {
    const params = new URLSearchParams(window.location.search);
    TRACKED.forEach((key) => {
      const v = params.get(key);
      if (v) found[key] = v.slice(0, 200);
    });
    if (Object.keys(found).length) {
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(found));
      return found;
    }
    const saved = sessionStorage.getItem(ATTRIBUTION_KEY);
    return saved ? (JSON.parse(saved) as Record<string, string>) : {};
  } catch {
    return found;
  }
}

export function leadSource(a: Record<string, string>) {
  return a.utm_source || (a.gclid || a.gbraid || a.wbraid ? "google" : a.fbclid ? "meta" : "direct");
}

export function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return /^[+\d\s\-()]+$/.test(phone.trim()) && digits.length >= 8 && digits.length <= 15;
}

// One place that talks to Google Tag Manager's dataLayer.
export function pushEvent(event: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ event, ...params });
}

// Google Ads "Submit lead forms" conversion. Call once per successful
// submission; gtag is defined in the <head> (app/layout.tsx).
export function trackAdsLead() {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", "conversion", {
    send_to: "AW-18650198698/VfiACLmA9tIdEKrljb1F",
    value: 1.0,
    currency: "INR",
  });
}
