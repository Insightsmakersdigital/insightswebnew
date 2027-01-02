import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../../components/Header";
import Footer from "../../../../components/Footer";
import BreadcrumbData from "../../../../components/BreadcrumbData";
import PageHero from "../../../../components/PageHero";
import SectionHead from "../../../../components/SectionHead";
import RevealHeading from "../../../../components/RevealHeading";
import FaqAccordion from "../../../../components/FaqAccordion";
import { SERVICES, SITE_NAME, CONTACT } from "../../../../data/site";
import { KOCHI_SERVICES } from "../../../../data/kochiServices";
import styles from "./kochi.module.css";

const SITE_URL = "https://www.insightsmarketers.com";

// Only the services listed in kochiServices.ts get a Kochi page.
export const dynamicParams = false;

export function generateStaticParams() {
  return KOCHI_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const k = KOCHI_SERVICES.find((s) => s.slug === slug);
  if (!k) return {};
  return {
    title: k.metaTitle,
    description: k.metaDescription,
    alternates: { canonical: `/services/${slug}/kochi/` },
  };
}

export default async function KochiServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = KOCHI_SERVICES.find((s) => s.slug === slug);
  const service = SERVICES.find((s) => s.slug === slug);
  if (!k || !service) notFound();

  const url = `${SITE_URL}/services/${slug}/kochi/`;
  const included = service.includedSentence.flatMap((seg) => (seg.kind === "term" ? [seg] : []));
  // The shared service FAQs come after the Kochi-specific ones.
  const faqs = [...k.faqs, ...service.faqs];
  const others = KOCHI_SERVICES.filter((s) => s.slug !== slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: k.h1,
      serviceType: service.title,
      description: k.metaDescription,
      url,
      areaServed: [
        { "@type": "City", name: "Kochi" },
        { "@type": "AdministrativeArea", name: "Kerala" },
      ],
      provider: { "@type": "ProfessionalService", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <Header />
      <BreadcrumbData
        trail={[
          ["Services", "/services/"],
          [service.title, `/services/${slug}/`],
          ["Kochi", `/services/${slug}/kochi/`],
        ]}
      />
      {schema.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}

      <main id="main">
        <PageHero
          eyebrow={`${service.title} · Kochi, Kerala`}
          heading={k.h1}
          subhead={service.headline}
          backHref={`/services/${slug}`}
          backLabel={service.title}
        />

        <section className="intro">
          <div className="wrap">
            <p className="intro-lead reveal">{k.answer}</p>
            <ul className={`${styles.proofStrip} reveal`}>
              <li>
                <strong>60+</strong> brands served across Kerala and the Gulf
              </li>
              <li>
                <strong>2024</strong> founded, in Kochi
              </li>
              <li>
                <strong>Founder-led</strong> no account manager in between
              </li>
            </ul>
            <div className="hero-actions reveal">
              <Link href="/contact" className="btn btn-primary btn-lg magnetic">
                <span>Book a free strategy call</span>
              </Link>
              <a href={CONTACT.whatsapp} className="btn btn-outline btn-lg" target="_blank" rel="noopener noreferrer">
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>
        </section>

        <section className="panel-light" id="included">
          <div className="wrap">
            <SectionHead index="01" eyebrow="What you get" heading={`${service.title}, in practice`} />
            <ul className={styles.deliverables}>
              {included.map((item) => (
                <li className="reveal" key={item.term}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="kochi">
          <div className="wrap">
            <SectionHead index="02" eyebrow="In Kochi" heading="Why it works differently here" />
            <p className={`${styles.body} reveal`}>{k.kochiAngle}</p>
            <h3 className={`${styles.subhead} reveal`}>Who this is for</h3>
            <ul className={`${styles.fit} reveal`}>
              {k.fit.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel-light" id="process">
          <div className="wrap">
            <SectionHead index="03" eyebrow="How we work" heading="Four steps, no surprises" />
            <ol className={styles.steps}>
              {service.approach.map((step, i) => (
                <li className="reveal" key={step.title}>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                    <p className={styles.stepDetail}>You get: {step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            {k.workCategory && (
              <p className={`${styles.body} reveal`}>
                See our <Link href={`/work/${k.workCategory.slug}`}>{k.workCategory.label}</Link>.
              </p>
            )}
          </div>
        </section>

        <section className="panel-light" id="faq">
          <div className="wrap">
            <SectionHead index="04" eyebrow="Questions" heading="Frequently asked" />
            <FaqAccordion items={faqs} />
          </div>
        </section>

        <section className={styles.related}>
          <div className="wrap">
            <div className="eyebrow-row">
              <p className="eyebrow">More in Kochi</p>
            </div>
            <p className={styles.relatedLinks}>
              {others.map((o) => {
                const label = SERVICES.find((s) => s.slug === o.slug)?.title ?? o.h1;
                return (
                  <Link key={o.slug} href={`/services/${o.slug}/kochi`}>
                    {label}
                  </Link>
                );
              })}
              <Link href="/landing/marketing">Digital marketing in Kochi</Link>
              <Link href="/landing/web-app">Web &amp; app development in Kochi</Link>
              {slug === "website-development" || slug === "app-development" ? (
                <Link href="/guides/web-development-company-in-kochi">How to choose a web development company in Kochi</Link>
              ) : (
                <Link href="/guides/digital-marketing-agency-in-kochi">How to choose a digital marketing agency in Kochi</Link>
              )}
              <Link href="/services">All services</Link>
            </p>
          </div>
        </section>

        <section className="service-cta">
          <div className="wrap">
            <div className="eyebrow-row">
              <p className="eyebrow">Ready when you are</p>
            </div>
            <RevealHeading as="h2" className="service-cta-heading" text={`Let's talk about ${service.title.toLowerCase()} in Kochi.`} />
            <div className="hero-actions reveal">
              <Link href="/contact" className="btn btn-invert btn-lg magnetic">
                <span>Start a project</span>
              </Link>
              <Link href="/contact" className="btn btn-outline btn-lg">
                <span>Book a free strategy call</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
