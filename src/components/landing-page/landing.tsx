"use client";
// Which words and pictures the landing template shows. Both ad pages use the
// same components; each picks its content set with <LandingProvider>.
import { createContext, useContext } from "react";
import { marketingContent } from "./marketing";
import { webAppContent } from "./webapp";

const sets = { "web-app": webAppContent, marketing: marketingContent };
export type LandingVariant = keyof typeof sets;
export type LandingContent = {
  page: LandingVariant;
  whatsapp: string;
  eyebrow: string;
  headline: [string, string]; // second part gets the yellow highlight
  intro: string;
  cta: string;
  hero: "growth" | "orbit"; // which hero animation
  rotating: readonly string[]; // words cycling under the headline (orbit hero)
  arrivals: readonly string[]; // five bubbles on the hero growth line
  heroShots: readonly { src: string; label: string; fit: string }[];
  // Either a counting number (`to`) or a short `title`.
  heroStats: readonly { to?: number; suffix?: string; title?: string; label: string; art: number }[];
  founderLine: readonly [string, string, string];
  partnersTitle: string;
  failsLine: readonly [string, string, string];
  servicesTitle: string;
  casesTitle: string;
  whyTitle: string;
  whyTabs: readonly string[];
  resultsNote: string;
  results: readonly (readonly [string, string, string])[];
  pillarsNote: string;
  differentNote: string;
  different: readonly (readonly [string, string])[];
  industriesNote: string;
  industries: readonly string[];
  advantageTitle: string;
  expert: { heading: readonly [string, string]; line: string; card: string; hurry: string; form: string };
  partners: readonly string[];
  failsTitle: readonly [string, string];
  fails: readonly { n: string; a: string; b: string }[];
  services: readonly { tab: string; title: string; icon: "web" | "brand" | "social" | "seo" | "video" | "ads" | "app" | "ai"; items: readonly (readonly [string, string])[] }[];
  serviceFacts: readonly (readonly [string, string])[];
  reels: readonly string[]; // video names in public/videos
  caseIntro: string;
  caseStudies: readonly {
    title: string; blurb: string; hero: string; heroFit?: string; thumbs: readonly string[]; logo: string;
    big: string; bigLabel: string; small: string; smallLabel: string;
  }[];
  trust: string;
  pillars: readonly (readonly [string, readonly string[]])[];
  testimonials: readonly { quote: string; name: string; company: string; logo: string }[];
  // [number, heading, body, drawing in CardArt]
  advantages: readonly (readonly [string, string, string, number])[];
  aboutLabel: string;
  popupLine: string;
  faqs: readonly { q: string; a: string }[];
  faqBanner: string;
  seoCopy: readonly { tag: string; text: string }[];
  legalLinks: boolean;
  privacyUrl?: string; // page-specific policy; unset: the site-wide one
  thankYouUrl?: string; // set: send the lead to this page; unset: thank them in the form
};

const Ctx = createContext<LandingContent>(webAppContent);
export const useLanding = () => useContext(Ctx);

export function LandingProvider({ variant, children }: { variant: LandingVariant; children: React.ReactNode }) {
  return <Ctx.Provider value={sets[variant]}>{children}</Ctx.Provider>;
}
