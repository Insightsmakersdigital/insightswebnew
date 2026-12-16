import type { Metadata } from "next";
import Link from "next/link";
import ApplyTopbar, { APPLY_WHATSAPP } from "../../../../components/ApplyTopbar";
import LeadConversion from "../../../../components/LeadConversion";
import { CONTACT } from "../../../../data/site";
import styles from "../apply.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/landing/marketing/thank-you/" },
  title: "Thank you",
  robots: { index: false, follow: false },
};

const STEPS = [
  { title: "Details received", note: "Done. They're with our team.", done: true },
  { title: "A strategist gets in touch", note: "By phone or WhatsApp, within one business day." },
  { title: "We talk through your goals", note: "And tell you what we'd do first." },
];

export default function ApplyThankYouPage() {
  const phone = CONTACT.phones[0];

  return (
    <div className={styles.page}>
      <ApplyTopbar logoHome />
      <LeadConversion />

      <main id="main" className={`${styles.thanks} panel-light`}>
        <div className={styles.thanksInner}>
          <svg className={styles.checkDraw} viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeWidth="2" pathLength="1" />
            <path d="M16 29l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
          </svg>
          <h1 className={styles.h1}>Thanks. We&apos;ve got your details.</h1>
          <p className={styles.sub}>
            A strategist will call or WhatsApp you within one business day. If it&apos;s urgent, you can reach a founder right now.
          </p>

          <ol className={styles.timeline}>
            {STEPS.map((s, i) => (
              <li key={s.title} className={styles.timelineItem} data-done={s.done || undefined} style={{ "--i": i } as React.CSSProperties}>
                <span className={styles.timelineMark} aria-hidden="true">
                  {s.done ? "✓" : i + 1}
                </span>
                <span>
                  <strong>{s.title}</strong>
                  <span>{s.note}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className={styles.thanksActions}>
            <a href={APPLY_WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              <span>Message us on WhatsApp</span>
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn btn-outline btn-lg">
              <span>Call {phone}</span>
            </a>
          </div>
          <p className={styles.thanksMore}>
            While you wait, see <Link href="/work">our work</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
