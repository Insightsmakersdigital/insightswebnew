import type { LandingContent } from "./landing";
import { WA, advantages, caseStudies, different, industries, partners, pillars, results, serviceFacts, services, whyTabs } from "./data";
import { faqs, testimonials } from "./content.generated";

export const webAppContent: LandingContent = {
  page: "web-app",
  whatsapp: WA,
  eyebrow: "Website & app studio · Kochi, Kerala",
  headline: ["Growth starts", "here"],
  intro: "Websites and apps that turn visitors into enquiries, designed and built in Kochi around how your customers actually buy.",
  cta: "Get a free quote",
  hero: "growth",
  rotating: [],
  heroStats: [
    { to: 60, suffix: "+", label: "brands worked with", art: 0 },
    { to: 10, suffix: "", label: "industries we build for", art: 1 },
    { to: 100, suffix: "%", label: "custom-built, no templates", art: 2 },
  ],
  founderLine: ["Work with the ", "founders", "Not an account manager."],
  partnersTitle: "We partner with some incredible brands, take a look.",
  failsLine: ["We build ", "websites and apps", " that bring you real business."],
  servicesTitle: "Our Services",
  casesTitle: "Case Studies",
  whyTitle: "Why Choose Us",
  whyTabs: whyTabs.map((t) => (t === "Services & Pillars" ? "What We Build" : t)),
  resultsNote: "Every number here is one we can put our name to.",
  results: [...results.slice(0, 2), ["100%", "custom-built", "websites and apps, designed around your business."]],
  pillarsNote: "Websites, mobile apps and web software, designed, built and supported by one team.",
  differentNote: "A Kerala-based studio, founded in 2024 and led directly by its two founders.",
  different: [
    different[0],
    ["Web and app under one roof", "Your website, mobile app and dashboard are built by one team, so they work together."],
    different[2],
    ["Support after launch", "We stay on after go-live to fix, maintain and improve what we built."],
  ],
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
    { src: "webapp/beyond-borders-web-app/dashboard.webp", label: "Student & loan tracker", fit: "object-cover object-left-top" },
    { src: "webapp/ikon-engineering/home-1.webp", label: "IKON Engineering", fit: "object-cover object-top" },
    { src: "webapp/dezwell-website/home-1.webp", label: "Dezwell", fit: "object-cover object-top" },
    { src: "work/web-app/beyond-borders-web-app.webp", label: "Beyond Borders app", fit: "object-cover object-[50%_40%]" },
  ],
  partners,
  failsTitle: ["Why Websites", "& Apps Fail"],
  fails: [
    { n: "01", a: "Slow to ", b: "Load" },
    { n: "02", a: "Enquiries ", b: "Slip Away" },
    { n: "03", a: "Confusing ", b: "To Use" },
    { n: "04", a: "Breaks on ", b: "Phones" },
  ],
  services: [
    { ...services[0], icon: "web" },
    { ...services[1], icon: "app" },
    {
      tab: "Web Apps & Software",
      title: "Web Apps",
      icon: "web",
      items: [
        ["Dashboards & Portals", "Your students, orders or customers in one place your team can use."],
        ["Custom Business Software", "Built around the way you already work, replacing scattered spreadsheets."],
        ["Payments & Tracking", "Record payments, follow dues and see what is pending at a glance."],
        ["Support & New Features", "We fix, maintain and extend it as your business grows."],
      ],
    },
    { ...services[4], icon: "seo" },
  ],
  serviceFacts,
  caseIntro:
    "If your website feels like everyone else’s, your audience will treat you like everyone else. We help you cross that line. Growth needs something sharp",
  caseStudies: caseStudies.map((c) => ("heroFit" in c ? { ...c, heroFit: "bg-[#0b3a2d] object-contain" } : c)),
  trust: "Trusted by growing brands across Kerala and the Gulf. 60+ brands since 2024, from education to engineering to retail.",
  pillars: [
    ["Websites", ["Business Websites", "E-Commerce Stores", "Landing Pages", "Technical & On-Page SEO"]],
    ["Apps", ["iOS & Android Apps", "App UX/UI Design", "Store Launch & Updates"]],
    ["Web Software", ["Dashboards & Portals", "Backend & API Integration", "Maintenance & Support"]],
  ],
  // Web and app clients speak first.
  testimonials: [...testimonials].sort((a, b) => Number(/web|app/i.test(b.service)) - Number(/web|app/i.test(a.service))),
  advantages: ([
    advantages[0],
    advantages[1],
    ["2", "App Platforms, iOS & Android", "Native or one cross-platform codebase, with store submission handled."],
    ["100%", "Custom-Built Websites & Apps", "Designed and coded around your business, not a template with your logo on it."],
    advantages[4],
    advantages[5],
    advantages[6],
    ["", "Support After Launch", "We stay on after go-live to maintain and improve your website or app."],
  ] as const).map(([n, h, p], i) => [n, h, p, i] as const),
  aboutLabel: "About Project",
  popupLine: "Tell us about your website or app. We will call you back with ideas and a free quote.",
  faqs: faqs.map((f) =>
    f.q === "Do you build apps?"
      ? { q: f.q, a: "Yes. iOS and Android apps, plus web apps and software like the student and loan tracker we made for Beyond Borders." }
      : f,
  ),
  faqBanner: "Get Expert Support to Grow Your Business Online",
  seoCopy: [
    { tag: "h2", text: "Website and Mobile App Development Company in Kochi, Kerala" },
    { tag: "p", text: "Insights Marketers is a Kochi-based studio building websites, mobile apps and web software for businesses in Kerala and the Gulf. Founded in 2024, it is led directly by founders Nived A. Sumithran (Chief Executive Officer) and Nuhman Daris (Chief Marketing Officer)." },
    { tag: "h2", text: "Web design and development" },
    { tag: "p", text: "Mobile-first, SEO-ready business websites and e-commerce stores, covering UX/UI design, front-end and back-end development, testing on real devices and support after launch." },
    { tag: "h2", text: "App development" },
    { tag: "p", text: "iOS and Android apps, dashboards and custom business software, including app design, backend and API integration, store submission and updates." },
    { tag: "h2", text: "Our process" },
    { tag: "p", text: "Every project follows four steps: we listen, we plan, we build, we measure." },
  ],
  legalLinks: false,
};
