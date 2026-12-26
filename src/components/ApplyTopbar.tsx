import Link from "next/link";
import styles from "../app/landing/marketing/apply.module.css";
import { CONTACT, SITE_SHORT } from "../data/site";

export const APPLY_WHATSAPP = `${CONTACT.whatsapp}?text=${encodeURIComponent("Hi, I'd like a free strategy call.")}`;

// Slim top bar for the ad landing pages. No site navigation on purpose: a
// visitor from an ad has one job here, so the only ways out are to call or
// message us. The logo links home only on the thank-you page.
export default function ApplyTopbar({ logoHome = false }: { logoHome?: boolean }) {
  const phone = CONTACT.phones[0];
  const logo = <img src="/logo.webp" alt={SITE_SHORT} width={400} height={120} className={styles.logo} />;

  return (
    <header className={styles.topbar}>
      {logoHome ? (
        <Link href="/" aria-label="Insights Marketers home">
          {logo}
        </Link>
      ) : (
        logo
      )}
      <div className={styles.topActions}>
        <a href={`tel:${phone.replace(/\s/g, "")}`} className={styles.callLink}>
          <span className={styles.callLabel}>Call</span> <span className={styles.callNumber}>{phone}</span>
        </a>
        <a href={APPLY_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.waPill}>
          WhatsApp
        </a>
      </div>
    </header>
  );
}
