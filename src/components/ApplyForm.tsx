"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../app/landing/marketing/apply.module.css";
import { CONTACT } from "../data/site";

// Same public Web3Forms key the /contact form uses (see ContactForm.tsx): it
// only lets someone submit TO the inbox, never read from it.
const WEB3FORMS_ACCESS_KEY = "f5543978-3e6a-486b-8d3a-69fea2f8023f";

export const LEAD_FLAG = "apply-lead-pending";
const ATTRIBUTION_KEY = "apply-attribution";
const TRACKED_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"];

const INTERESTS = ["Marketing & ads", "Branding & packaging", "Website or app", "Not sure yet"];

// Ad clicks arrive with ?utm_*, gclid (Google) or fbclid (Meta). Keep the
// first set for the session so the lead still carries it if the visitor
// scrolls, reloads or comes back to the form later.
function readAttribution(): Record<string, string> {
  const found: Record<string, string> = {};
  try {
    const params = new URLSearchParams(window.location.search);
    TRACKED_PARAMS.forEach((key) => {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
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

type Errors = { name?: string; phone?: string };

function validate(name: string, phone: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d\s\-()]+$/.test(phone.trim()) || digits.length < 8 || digits.length > 15) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  return errors;
}

// Small check mark inside a field once its value is good. Decorative: the
// field's own validity is what assistive tech reads.
function Tick({ on }: { on: boolean }) {
  return (
    <svg className={styles.tick} data-on={on || undefined} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The one short lead form used twice on /apply (top of page and bottom).
// `idPrefix` keeps ids unique when both are on the page.
export default function ApplyForm({ idPrefix, anchorId }: { idPrefix: string; anchorId?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  // Which required fields currently hold a usable value: drives the tick.
  const [ok, setOk] = useState({ name: false, phone: false });

  useEffect(() => {
    readAttribution();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "");
    const phone = String(values.get("phone") ?? "");
    const email = String(values.get("email") ?? "").trim();

    const found = validate(name, phone);
    if (found.name || found.phone) {
      setErrors(found);
      form.querySelector<HTMLInputElement>(found.name ? 'input[name="name"]' : 'input[name="phone"]')?.focus();
      return;
    }
    setErrors({});
    setFailed(false);

    const attribution = readAttribution();
    const source = attribution.utm_source || (attribution.gclid ? "google" : attribution.fbclid ? "meta" : "direct");

    const data = new FormData();
    data.append("access_key", WEB3FORMS_ACCESS_KEY);
    data.append("subject", `New ad lead (${source}) from ${name.trim()}`);
    data.append("from_name", "Insights Marketers /landing/marketing");
    data.append("name", name.trim());
    data.append("phone", phone.trim());
    if (email) data.append("email", email);
    data.append("interested_in", String(values.get("interest") ?? "") || "Not specified");
    data.append("lead_source", source);
    Object.entries(attribution).forEach(([key, value]) => data.append(key, value));
    data.append("landing_page", window.location.href);
    if (document.referrer) data.append("referrer", document.referrer);
    // Web3Forms spam honeypot, same as the contact form.
    if (values.get("botcheck")) data.append("botcheck", "on");

    setSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await res.json();
      if (!result.success) throw new Error("rejected");

      // The thank-you page fires the conversion event (once, from this flag).
      // A full page load rather than a client-side route, so ad tags that
      // wait for a normal page view also fire.
      let flagged = true;
      try {
        sessionStorage.setItem(LEAD_FLAG, "1");
      } catch {
        flagged = false;
      }
      if (!flagged) {
        const w = window as unknown as { dataLayer?: unknown[] };
        (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", form_id: "apply", lead_source: source });
      }
      window.location.assign("/landing/marketing/thank-you/");
    } catch {
      setFailed(true);
      setSubmitting(false);
    }
  }

  const id = (field: string) => `${idPrefix}-${field}`;

  return (
    <form
      ref={formRef}
      id={anchorId}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-apply-form
    >
      <div className={styles.field}>
        <label htmlFor={id("name")}>Your name</label>
        <div className={styles.inputWrap}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? id("name-error") : undefined}
            onChange={(e) => {
              setOk((o) => ({ ...o, name: e.target.value.trim().length >= 2 }));
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            required
          />
          <Tick on={ok.name} />
        </div>
        {errors.name && (
          <p className={styles.error} id={id("name-error")} role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id("phone")}>WhatsApp / phone number</label>
        <div className={styles.inputWrap}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="+91"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? id("phone-error") : undefined}
            onChange={(e) => {
              setOk((o) => ({ ...o, phone: !validate("ok", e.target.value).phone }));
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            required
          />
          <Tick on={ok.phone} />
        </div>
        {errors.phone && (
          <p className={styles.error} id={id("phone-error")} role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id("email")}>
          Email <span className={styles.optional}>(optional)</span>
        </label>
        <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" enterKeyHint="send" />
      </div>

      <fieldset className={styles.interests}>
        <legend>
          What do you need? <span className={styles.optional}>(optional)</span>
        </legend>
        <div className={styles.chips}>
          {INTERESTS.map((label) => (
            <label className={styles.chip} key={label}>
              <input type="radio" name="interest" value={label} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <input type="checkbox" name="botcheck" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" className={styles.submit} disabled={submitting} data-sending={submitting || undefined}>
        <span>{submitting ? "Sending…" : "Get my free strategy call"}</span>
      </button>

      <p className={styles.assurance}>A strategist replies within one business day. No obligation.</p>

      <div aria-live="polite">
        {failed && (
          <p className={styles.failure}>
            That didn&apos;t go through. Please{" "}
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>{" "}
            or call <a href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}>{CONTACT.phones[0]}</a> and we&apos;ll pick it up from there.
          </p>
        )}
      </div>
    </form>
  );
}
