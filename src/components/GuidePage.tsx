import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import BreadcrumbData from "./BreadcrumbData";
import PageHero from "./PageHero";
import SectionHead from "./SectionHead";
import RevealHeading from "./RevealHeading";
import FaqAccordion from "./FaqAccordion";
import { SITE_NAME, CONTACT } from "../data/site";
import styles from "./GuidePage.module.css";

const SITE_URL = "https://www.insightsmarketers.com";

export interface GuideData {
  path: string; // with leading and trailing slash
  eyebrow: string;
  h1: string;
  headline: string; // schema headline
  description: string; // schema + meta
  subhead: string;
  published: string; // ISO date
  modified: string; // ISO date
  updatedLabel: string;
  author: string;
  shortAnswer: string;
  criteriaHeading: string;
  criteria: { title: string; text: string; ask: string }[];
  typesHeading: string;
  types: { title: string; text: string }[];
  costFactors: string[];
  costNote: string;
  usHeading: string;
  usRows: { criterion: string; answer: string }[];
  fitYes: string[];
  fitNo: string[];
  faqs: { question: string; answer: string }[];
  related: [label: string, href: string][];
}

// A buyer's guide that is only about us: how to choose, then how we measure
// up to the same checklist. No other company is named.
export default function GuidePage({ g }: { g: GuideData }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.headline,
      description: g.description,
      datePublished: g.published,
      dateModified: g.modified,
      mainEntityOfPage: `${SITE_URL}${g.path}`,
      author: { "@type": "Person", name: g.author, worksFor: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` } },
      publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/`, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <Header />
      <BreadcrumbData trail={[[g.eyebrow, g.path]]} />
      {schema.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}

      <main id="main">
        <PageHero eyebrow={g.eyebrow} heading={g.h1} subhead={g.subhead} />

        <section className="intro">
          <div className="wrap">
            <p className={`${styles.byline} reveal`}>
              By <strong>{g.author}</strong>, {SITE_NAME} · Updated <time dateTime={g.modified}>{g.updatedLabel}</time>
            </p>
            <p className="intro-lead reveal">{g.shortAnswer}</p>
            <p className={`${styles.note} reveal`}>
              <strong>Note:</strong> {SITE_NAME} wrote this guide. The checklist applies to any company you are
              considering, including us, and we show how we measure up to it in section 04.
            </p>
          </div>
        </section>

        <section className="panel-light" id="criteria">
          <div className="wrap">
            <SectionHead index="01" eyebrow="The checklist" heading={g.criteriaHeading} />
            <div>
              {g.criteria.map((c, i) => (
                <div className={`${styles.entry} reveal`} key={c.title}>
                  <span className={styles.entryNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className={styles.entryTitle}>{c.title}</h3>
                    <p className={styles.entryText}>{c.text}</p>
                    <p className={styles.entryAsk}>
                      <strong>Ask:</strong> {c.ask}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="types">
          <div className="wrap">
            <SectionHead index="02" eyebrow="Types" heading={g.typesHeading} />
            <div>
              {g.types.map((t, i) => (
                <div className={`${styles.entry} reveal`} key={t.title}>
                  <span className={styles.entryNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className={styles.entryTitle}>{t.title}</h3>
                    <p className={styles.entryText}>{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel-light" id="cost">
          <div className="wrap">
            <SectionHead index="03" eyebrow="Cost" heading="What affects the price" />
            <ul className={`${styles.list} reveal`}>
              {g.costFactors.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className={`${styles.entryText} reveal`}>{g.costNote}</p>
          </div>
        </section>

        <section id="us">
          <div className="wrap">
            <SectionHead index="04" eyebrow={SITE_NAME} heading={g.usHeading} />
            <div className={`${styles.tableWrap} reveal`} tabIndex={0} role="region" aria-label={`How ${SITE_NAME} measures up`}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Checklist item</th>
                    <th scope="col">{SITE_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  {g.usRows.map((r) => (
                    <tr key={r.criterion}>
                      <th scope="row">{r.criterion}</th>
                      <td>{r.answer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={`${styles.cols} reveal`} style={{ marginTop: "var(--space-10)" }}>
              <div>
                <h3>We&apos;re a good fit if</h3>
                <ul className={styles.list}>
                  {g.fitYes.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>We&apos;re probably not if</h3>
                <ul className={styles.list}>
                  {g.fitNo.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="panel-light" id="faq">
          <div className="wrap">
            <SectionHead index="05" eyebrow="Questions" heading="Frequently asked" />
            <FaqAccordion items={g.faqs} />
          </div>
        </section>

        <section className={styles.related}>
          <div className="wrap">
            <div className="eyebrow-row">
              <p className="eyebrow">Related</p>
            </div>
            <p className={styles.relatedLinks}>
              {g.related.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </p>
          </div>
        </section>

        <section className="service-cta">
          <div className="wrap">
            <div className="eyebrow-row">
              <p className="eyebrow">Ready when you are</p>
            </div>
            <RevealHeading as="h2" className="service-cta-heading" text="Talk to the founders." />
            <div className="hero-actions reveal">
              <Link href="/contact" className="btn btn-invert btn-lg magnetic">
                <span>Start a project</span>
              </Link>
              <a href={CONTACT.whatsapp} className="btn btn-outline btn-lg" target="_blank" rel="noopener noreferrer">
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
