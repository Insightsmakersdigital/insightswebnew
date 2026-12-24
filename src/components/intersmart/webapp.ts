import type { LandingContent } from "./landing";
import { WA, advantages, caseStudies, different, fails, industries, partners, pillars, results, serviceFacts, services, whyTabs } from "./data";
import { faqs, seoCopy, testimonials } from "./content.generated";

const serviceIcons = ["web", "app", "brand", "social", "seo", "video"] as const;

export const webAppContent: LandingContent = {
  page: "web-app",
  whatsapp: WA,
  eyebrow: "Website & app studio · Kochi, Kerala",
  headline: ["Growth starts", "here"],
  intro: "Websites and apps that turn visitors into enquiries, built by the people you will actually talk to.",
  cta: "Get a free quote",
  hero: "growth",
  rotating: [],
  heroStats: [
    { to: 60, suffix: "+", label: "brands worked with", art: 0 },
    { to: 10, suffix: "", label: "industries we build for", art: 1 },
    { to: 9, suffix: "", label: "disciplines, three pillars", art: 2 },
  ],
  founderLine: ["Work with the ", "founders", "Not an account manager."],
  founder: { img: "team/nived.webp", name: "Nived A. Sumithran", role: "Chief Executive Officer" },
  partnersTitle: "We partner with some incredible brands, take a look.",
  failsLine: ["We build ", "strategies", " that drive real business growth."],
  servicesTitle: "Our Services",
  casesTitle: "Case Studies",
  whyTitle: "Why Choose Us",
  whyTabs,
  resultsNote: "Every number here is one we can put our name to.",
  results,
  pillarsNote: "Marketing, Branding and Build: nine specialized disciplines designed to work synchronously toward business growth.",
  differentNote: "A Kerala-based studio, founded in 2024 and led directly by its two founders.",
  different,
  industriesNote: "Not limited to one vertical: almost any industry whose needs match the studio's services.",
  industries,
  advantageTitle: "The Advantage We Bring",
  expert: {
    heading: ["Speak to", "Founders"],
    line: "You work with us. Not an account manager.",
    card: "Let's get your project started.",
    hurry: "In a hurry? Give us a call or chat with us instantly on WhatsApp.",
    form: "Speak With Our Founders",
  },
  arrivals: ["New enquiry", "Phone call", "WhatsApp message", "Quote request", "New order"],
  // Real projects, shown the same way as the case studies further down.
  heroShots: [
    { src: "work/smm/arena-animation-thrissur.webp", label: "Arena Animation", fit: "object-cover object-top" },
    { src: "webapp/ikon-engineering/home-1.webp", label: "IKON Engineering", fit: "object-cover object-top" },
    { src: "webapp/dezwell-website/home-1.webp", label: "Dezwell", fit: "object-cover object-top" },
    { src: "work/web-app/beyond-borders-web-app.webp", label: "Beyond Borders app", fit: "object-cover object-[50%_40%]" },
  ],
  partners,
  failsTitle: ["Why Your", "Website Fails"],
  fails,
  services: services.map((s, i) => ({ ...s, icon: serviceIcons[i] })),
  serviceFacts,
  caseIntro:
    "If your website feels like everyone else’s, your audience will treat you like everyone else. We help you cross that line. Growth needs something sharp",
  caseStudies: caseStudies.map((c) => ("heroFit" in c ? { ...c, heroFit: "bg-[#0b3a2d] object-contain" } : c)),
  trust: "Trusted by growing brands across Kerala and the Gulf. 12+ brands since 2024, from education to engineering to retail.",
  pillars,
  testimonials,
  advantages: advantages.map(([n, h, p], i) => [n, h, p, i] as const),
  aboutLabel: "About Project",
  faqs,
  faqBanner: "Get Expert Support to Grow Your Business Online",
  seoCopy,
  legalLinks: false,
};
