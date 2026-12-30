"use client";

import { useEffect } from "react";
import { LEAD_FLAG } from "./ApplyForm";
import { trackAdsLead } from "./webapp/leadUtils";

// Runs on the thank-you page only. Pushes one `generate_lead` event to
// Google Tag Manager for each real form submission: the flag is set by
// ApplyForm just before it sends the visitor here and is cleared on read, so
// a refresh or a direct visit to this URL does not count as a second lead.
export default function LeadConversion() {
  useEffect(() => {
    let pending = false;
    try {
      pending = sessionStorage.getItem(LEAD_FLAG) === "1";
      if (pending) sessionStorage.removeItem(LEAD_FLAG);
    } catch {
      // storage blocked: ApplyForm already pushed the event itself
    }
    if (!pending) return;
    const w = window as unknown as { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", form_id: "apply" });
    trackAdsLead();
  }, []);

  return null;
}
