import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import BreadcrumbData from "../../../components/BreadcrumbData";
import Footer from "../../../components/Footer";
import RevealHeading from "../../../components/RevealHeading";
import WorkGrid from "../../../components/WorkGrid";
import WebAppShowcase from "../../../components/WebAppShowcase";
import DriftWall from "../../../components/DriftWall";
import { WORK_ITEMS, WORK_CATEGORIES, INSTAGRAM_POST_COUNT, seededImage, type WorkItem } from "../../../data/site";

// Carousel posts are extra files next to the grid image: Post-3.webp,
// Post-3-2.webp, Post-3-3.webp... Read the folders once at build time so
// the Instagram popup knows every post's slide count up front, instead of
// probing for each file over the network when a post is opened.
function carouselCounts(items: WorkItem[]) {
  const out: Record<string, Record<number, number>> = {};
  for (const item of items) {
    if (item.category !== "smm") continue;
    let files: Set<string>;
    try {
      files = new Set(fs.readdirSync(path.join(process.cwd(), "public", "images", "instagram", item.slug)));
    } catch {
      continue;
    }
    const counts: Record<number, number> = {};
    for (let n = 1; n <= INSTAGRAM_POST_COUNT; n++) {
      let k = 1;
      while (files.has(`Post-${n}-${k + 1}.webp`)) k++;
      if (k > 1) counts[n] = k;
    }
    out[item.slug] = counts;
  }
  return out;
}

export function generateStaticParams() {
  return WORK_CATEGORIES.map((category) => ({ service: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service } = await params;
  const category = WORK_CATEGORIES.find((c) => c.slug === service);
  if (!category) return {};
  return {
    title: `${category.label} Work`,
    description: `${category.label} work by Insights Marketers: case studies from real client projects, from our founder-led studio in Kerala.`,
    alternates: { canonical: `/work/${category.slug}/` },
  };
}

export default async function WorkServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const category = WORK_CATEGORIES.find((c) => c.slug === service);
  if (!category) notFound();

  const items = WORK_ITEMS.filter((w) => w.category === category.slug);
  const driftItems = items.map((w) => ({
    image: seededImage(w.slug, w.category),
    fallbackImage: w.gallery?.[0],
    title: w.project,
  }));

  const workSections = [
    {
      heading: category.label,
      items,
      pendingNote: items.length === 0 ? "More on the way" : undefined,
    },
  ];

  return (
    <>
      <Header />
      <BreadcrumbData trail={[["Work", "/work/"], [category.label, `/work/${category.slug}/`]]} />

      <main id="main">
        <section className="work-hero">
          <div className="work-hero-wall">
            <DriftWall
              items={driftItems}
              columns={5}
              tileWidth={170}
              tileHeight={112}
              gap={14}
              tilt={16}
              turn={-14}
              perspective={1200}
              depth={120}
              speed={30}
              direction="up"
              variance={0.45}
              parallax={0.5}
              lift={48}
              fade={0.6}
              dim={0.5}
              overlayColor="#0f0f0f"
            />
          </div>
          <div className="work-hero-content wrap">
            <div className="work-hero-left">
              <Link href="/work" className="page-back-link reveal">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Work
              </Link>
              <p className="eyebrow reveal">Case studies</p>
              <RevealHeading as="h1" text={category.label} className="work-hero-heading" />
            </div>
            <p className="work-hero-sub reveal">
              {category.slug === "web-app"
                ? "Apps and websites we've worked on. Open one and look through its screens."
                : "Real case studies from this discipline. Click any of them for the full story."}
            </p>
          </div>
        </section>

        {category.slug === "web-app" ? <WebAppShowcase items={items} /> : <WorkGrid sections={workSections} slideCounts={carouselCounts(items)} />}
      </main>

      <Footer />
    </>
  );
}
