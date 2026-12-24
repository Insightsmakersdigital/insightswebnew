"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { A, I, TEL, BRAND, EMAIL, PHONES, socials } from "./data";
import { useLanding } from "./landing";
import { LEAD_FLAG } from "../ApplyForm";
import { WEB3FORMS_ACCESS_KEY, isValidPhone, leadSource, pushEvent, readAttribution } from "../webapp/leadUtils";

function ExpertForm({ submitLabel = "Submit Now", compact = false }: { submitLabel?: string; compact?: boolean }) {
  const { page, thankYouUrl, aboutLabel } = useLanding();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    if (name.length < 2) return setError("Please enter your name.");
    if (!isValidPhone(phone)) return setError("Please enter a valid phone or WhatsApp number.");
    setError("");
    const attribution = readAttribution();
    const source = leadSource(attribution);
    const data = new FormData();
    data.append("access_key", WEB3FORMS_ACCESS_KEY);
    data.append("subject", `[${page}] New ad lead (${source}) from ${name}`);
    data.append("from_name", `Insights Marketers /landing/${page}`);
    data.append("name", name);
    data.append("phone", phone);
    const email = String(f.get("email") ?? "").trim();
    const about = String(f.get("about") ?? "").trim();
    if (email) data.append("email", email);
    if (about) data.append("brief", about);
    data.append("lead_source", source);
    Object.entries(attribution).forEach(([k, v]) => data.append(k, v));
    data.append("landing_page", window.location.href);
    if (document.referrer) data.append("referrer", document.referrer);
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: data });
      const result = await res.json();
      if (!result.success) throw new Error("rejected");
      if (thankYouUrl) {
        // The thank-you page fires the conversion event once, from this flag.
        try {
          sessionStorage.setItem(LEAD_FLAG, "1");
        } catch {
          pushEvent("generate_lead", { form_id: "apply", lead_source: source });
        }
        window.location.assign(thankYouUrl);
        return;
      }
      pushEvent("generate_lead", { form_id: page, lead_source: source });
      setSent(true);
    } catch {
      setError("Something went wrong. Please call or WhatsApp us instead.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="grid min-h-[200px] place-items-center text-center text-white">
        <div>
          <img src={A("thankyou-icon.svg")} alt="" className="mx-auto h-16 w-16" />
          <p className="mt-3 text-[18px]">Thank you! We will contact you shortly.</p>
        </div>
      </div>
    );
  }
  return (
    <form
      onSubmit={submit}
      className="space-y-5"
    >
      <label className="block text-[13px] text-white">
        Phone <span className="text-[#ff5a5a]">*</span>
        <input required type="tel" name="phone" className="field" />
      </label>
      <label className="block text-[13px] text-white">
        {compact ? "Name" : "Full Name"}
        <input required type="text" name="name" className="field" />
      </label>
      {!compact && (
        <>
          <label className="block text-[13px] text-white">
            Business Email
            <input type="email" name="email" className="field" />
          </label>
          <label className="block text-[13px] text-white">
            {aboutLabel}
            <textarea name="about" rows={2} className="field resize-none" />
          </label>
        </>
      )}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && <p role="alert" className="text-[13px] text-[#ff8a8a]">{error}</p>}
      <button
        type="submit"
        disabled={sending}
        className="h-[44px] rounded-full bg-white px-7 text-[13px] font-bold text-black transition-colors hover:bg-[#ffcb02] disabled:opacity-60"
      >
        {sending ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}

export function SpeakExperts() {
  const { page, whatsapp, expert, founder } = useLanding();
  return (
    <section id="SheduleMeeting" className="bg-[#faf8f6] pb-[80px] pt-[110px]">
      <div className="ism-wrap grid items-end gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-[clamp(56px,6.7vw,96px)] font-normal leading-[0.95]">
            {expert.heading[0]} <br />
            {expert.heading[1]}<span className="dots"><i /><i /><i /></span>
          </h2>
          <p className="mt-3 text-[13px] font-light">{expert.line}</p>
          <div className="mt-8 flex flex-wrap gap-[15px]">
            {page === "marketing" && (
              <div className="relative h-[237px] w-[190px] shrink-0 overflow-hidden rounded-2xl bg-black">
                <img src={I(founder.img)} alt={founder.name} className="h-full w-full object-cover" />
                <p className="absolute bottom-3 left-3 text-[14px] leading-tight text-white">
                  <b>{founder.name}</b><br /><span className="font-light">{founder.role}</span>
                </p>
              </div>
            )}
            <div
              className="flex-1 rounded-2xl bg-black p-9 text-white"
              style={{ minWidth: 260, minHeight: 237 }}
            >
              <span className="rounded-full border border-white/20 px-3 py-1 text-[13px]">
                <i className="mr-1 inline-block h-[8px] w-[8px] rounded-full bg-[#4cd964]" />Online Now
              </span>
              <h3 className="mt-5 text-[34px] font-normal leading-tight">{expert.card}</h3>
              <p className="mt-3 text-[13px] font-light">{expert.hurry}</p>
              <div className="mt-5 flex gap-3">
                <a href={whatsapp} className="flex h-[38px] items-center gap-2 rounded-[4px] bg-[#25d366] px-4 text-[14px] font-bold">
                  <img src={A("whatsapp-icon.svg")} alt="" className="h-4 w-4" /> Chat Now
                </a>
                <a href={TEL} className="flex h-[38px] items-center gap-2 rounded-[4px] bg-white px-4 text-[14px] font-bold text-black">
                  <img src={A("call-icon.svg")} alt="" className="h-4 w-4" /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-[#111] p-8" id="Expert">
          <h3 className="mb-5 text-[30px] text-white">{expert.form}</h3>
          <ExpertForm />
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { faqs, faqBanner, whatsapp } = useLanding();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section
      id="Faq"
      className="bg-faq relative pb-[90px] pt-[80px]"
    >
      <div className="ism-wrap">
        <h2 className="mTle">
          Frequently <br />
          Asked Questions<span className="dots"><i /><i /><i /></span>
        </h2>
        <div className="mt-[44px] grid items-start gap-x-6 gap-y-2 lg:grid-cols-2">
          {[faqs.slice(0, Math.ceil(faqs.length / 2)), faqs.slice(Math.ceil(faqs.length / 2))].map((col, c) => (
            <div key={c} className="flex flex-col gap-2">
              {col.map((f, k) => {
                const i = c === 0 ? k : Math.ceil(faqs.length / 2) + k;
                return (
                  <div key={f.q} className={`faq-item ${open === i ? "open" : ""}`}>
                    <button
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-[13px]"
                      aria-expanded={open === i}
                      onClick={() => setOpen(open === i ? null : i)}
                    >
                      {f.q}
                      <svg className="chev h-4 w-4 shrink-0 transition-transform" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="m3 6 5 5 5-5" />
                      </svg>
                    </button>
                    <div className="faq-a">
                      <div>
                        <p className="px-4 pb-4 text-[13px] font-light leading-[1.4]">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 rounded-[4px] bg-[#4a4a4a] px-4 py-2 text-[17px] text-white md:mx-auto md:w-fit">
          {faqBanner}
          <a href={whatsapp} className="flex items-center gap-2 rounded-[4px] bg-white px-3 py-2 text-[14px] font-bold text-black">
            <img src={A("call-icon.svg")} alt="" className="h-4 w-4" /> Chat With An Expert
          </a>
        </div>
      </div>
    </section>
  );
}

export function Company() {
  const { seoCopy } = useLanding();
  const [more, setMore] = useState(false);
  return (
    <section id="company" className="bg-[#f5f7fb] py-[24px]">
      <div className="ism-wrap">
        <div className={more ? "" : "max-h-[64px] overflow-hidden"}>
          {seoCopy.map((b, i) =>
            b.tag === "h1" ? (
              <h1 key={i} className="text-[20px] font-bold">{b.text}</h1>
            ) : b.tag === "h2" ? (
              <h2 key={i} className="mt-5 text-[16px] font-bold">{b.text}</h2>
            ) : b.tag === "li" ? (
              <li key={i} className="ml-5 list-disc text-[12px] font-light">{b.text}</li>
            ) : (
              <p key={i} className="mt-1 text-[12px] font-light leading-[1.45]">{b.text}</p>
            ),
          )}
        </div>
        <button onClick={() => setMore(!more)} className="mt-2 text-[12px] font-bold text-[#0a4ccf]">
          {more ? "Read Less" : "Read More"}
        </button>
      </div>
    </section>
  );
}

export function Footer() {
  const { whatsapp, legalLinks } = useLanding();
  const head = "text-[12px] text-white/45";
  const link = "w-fit text-[14px] text-white transition-colors hover:text-[#ffcb02]";
  return (
    <footer id="LandingFooter" className="bg-[#0c0c0c] pt-[40px] text-white max-md:pb-[86px]">
      <div className="ism-wrap">
        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1.3fr_0.7fr]">
          <div className="col-span-2 lg:col-span-1">
            <img src={I("logo.png")} alt={BRAND} className="h-auto w-[120px] brightness-0 invert" />
            <p className="mt-4 max-w-[300px] text-[18px] leading-[1.3]">
              You work with us. <span className="block text-white/45">Not an account manager.</span>
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className={head}>Call</p>
            {PHONES.map((p) => (
              <a key={p.tel} href={p.tel} data-loc="footer" className={link}>{p.display}</a>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className={head}>Write</p>
            <a href={`mailto:${EMAIL}`} className={`${link} break-all`}>{EMAIL}</a>
            <a href={whatsapp} data-loc="footer" className="mt-1 flex h-[38px] w-fit items-center gap-2 rounded-full bg-[#ffcb02] px-4 text-[13px] font-bold text-black">
              <img src={A("whatsapp-icon.svg")} alt="" className="h-4 w-4" />
              WhatsApp us
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <p className={head}>Follow</p>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a>
            ))}
          </div>
        </div>
        <p className="mt-8 border-t border-white/15 py-5 text-[12px] text-white/45">© 2026 {BRAND}. All rights reserved.
          {legalLinks && (
            <>
              {" "}<a href="/privacy-policy/" className="ml-3 underline">Privacy policy</a>
              <a href="/terms-of-service/" className="ml-3 underline">Terms of service</a>
            </>
          )}
        </p>
      </div>
    </footer>
  );
}

export function FloatingCta() {
  const { page, whatsapp, expert } = useLanding();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Web-app page only: quote buttons open the popup, and it opens by itself on every page load.
  useEffect(() => {
    if (page !== "web-app") return;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href="#SheduleMeeting"]')) return;
      e.preventDefault();
      setOpen(true);
    };
    const timer = setTimeout(() => {
      // Never interrupt someone already filling in the form on the page.
      if (!document.activeElement?.closest("form")) setOpen(true);
    }, 12000);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", onClick);
    };
  }, [page]);

  return (
    <>
      <button onClick={() => setOpen(true)} className="gp-tab">
        Get Proposal
      </button>
      {/* Sticky WhatsApp: pill on desktop, full-width call + WhatsApp bar on phones */}
      <a
        href={whatsapp}
        data-loc="sticky"
        aria-label="Chat on WhatsApp"
        className="wa-pulse fixed bottom-6 right-6 z-40 hidden h-[58px] items-center gap-3 rounded-full bg-[#25d366] pl-4 pr-6 text-[15px] font-bold text-black shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-transform hover:-translate-y-0.5 md:flex"
      >
        <img src={A("whatsapp-icon.svg")} alt="" className="h-7 w-7" />
        Chat on WhatsApp
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-black/90 p-3 backdrop-blur md:hidden">
        <a href={TEL} data-loc="sticky" className="flex h-[50px] flex-1 items-center justify-center rounded-full border border-white/30 text-[15px] font-bold text-white">
          Call now
        </a>
        <a href={whatsapp} data-loc="sticky" className="flex h-[50px] flex-[1.4] items-center justify-center gap-2 rounded-full bg-[#25d366] text-[15px] font-bold text-black">
          <img src={A("whatsapp-icon.svg")} alt="" className="h-6 w-6" />
          WhatsApp
        </a>
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={expert.form}
        className="m-auto w-[calc(100%-32px)] max-w-[420px] rounded-2xl bg-black p-8 backdrop:bg-black/60"
      >
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute right-4 top-4">
          <img src={A("close-btn.svg")} alt="" className="h-5 w-5" />
        </button>
        <h3 className="mb-5 pr-6 text-[22px] text-white">{expert.form}</h3>
        <ExpertForm submitLabel="Submit" compact />
      </dialog>
    </>
  );
}
