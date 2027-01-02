import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import ServiceHoverList from "../../components/ServiceHoverList";
import { SERVICES } from "../../data/site";
import styles from "./services.module.css";
import { shareCard } from "../../data/shareCard";

export const metadata: Metadata = {
  ...shareCard("services"),
  alternates: { canonical: "/services/" },
  title: "Services",
  description: `Social media, SEO, ads, branding, packaging, websites, apps and automation: ${SERVICES.length} services from one founder-led studio in Kerala.`,
};

// Real photography, one file per service slug, dropped in at
// public/images/services/{slug}.webp (3:4 portrait, matches the hover
// preview's aspect-ratio in services.module.css).
const rows = SERVICES.map((service, i) => ({
  service,
  number: String(i + 1).padStart(2, "0"),
  image: `/images/services/${service.slug}.webp`,
}));

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main id="main" className={styles.pageCompact}>
        <PageHero eyebrow="What we do" heading="Everything we do. One list." subhead={`${SERVICES.length} disciplines, in one place.`} light={false} />

        <section>
          <div className="wrap">
            <ServiceHoverList rows={rows} />
            <p className="reveal" style={{ marginTop: "var(--space-8)", fontSize: "0.85rem", opacity: 0.6 }}>
              Based in Kochi:{" "}
              <Link href="/landing/marketing" style={{ textDecoration: "underline", textUnderlineOffset: "0.2em" }}>digital marketing</Link>{" "}
              and{" "}
              <Link href="/landing/web-app" style={{ textDecoration: "underline", textUnderlineOffset: "0.2em" }}>web &amp; app development</Link>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
