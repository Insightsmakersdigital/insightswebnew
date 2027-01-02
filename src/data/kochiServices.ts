// Copy for the /services/{slug}/kochi/ pages. These sit beside the main
// service pages (which are untouched) and exist to answer "X agency in Kochi"
// searches. Everything reusable (what's included, process) is read from
// SERVICES in site.ts at render time; only the Kochi-specific wording lives here.
// Keep claims to facts the site already states: founder-led, founded 2024,
// 60+ brands across Kerala and the Gulf. No prices and no local client claims
// we can't back up.

export interface KochiFaq {
  question: string;
  answer: string;
}

export interface KochiService {
  slug: string; // must match a slug in SERVICES
  h1: string;
  metaTitle: string;
  metaDescription: string;
  answer: string; // answer-first summary, about 50-70 words
  kochiAngle: string;
  fit: string[]; // "who it's for"
  // Work category this service's case studies live under, if any.
  workCategory?: { slug: string; label: string };
  faqs: KochiFaq[];
}

export const KOCHI_SERVICES: KochiService[] = [
  {
    slug: "social-media-marketing",
    h1: "Social Media Marketing Agency in Kochi",
    metaTitle: "Social Media Marketing Agency in Kochi",
    metaDescription:
      "Social media marketing for Kochi businesses: content plans, reels, paid social and weekly reporting, run by the founders. Free strategy call.",
    answer:
      "Insights Marketers is a Kochi-based studio that runs social media marketing for businesses in Kochi, Kerala and the Gulf. We plan the content, make the posts and reels, run paid social and report weekly, and you deal with the founders directly, not an account manager.",
    kochiAngle:
      "Kochi is a crowded market for education, hospitality, retail, healthcare and startups, and many buyers here are reached in both Malayalam and English, with family or business ties in the Gulf. We choose two or three platforms on purpose, plan language and timing around your real customers, and judge every campaign on enquiries, not likes.",
    fit: [
      "Local businesses in Kochi that post irregularly and want a real plan",
      "Brands that need reels and creative as well as scheduling",
      "Owners who want paid social and organic content managed together",
    ],
    workCategory: { slug: "smm", label: "social media case studies" },
    faqs: [
      {
        question: "How much does social media marketing cost in Kochi?",
        answer:
          "It depends on how many platforms you want, how often you post, how much video is involved and whether paid ads are included. Ad spend goes straight to the platforms and is separate from our fee. We quote in writing after a short audit of your profiles.",
      },
      {
        question: "How soon will I see results?",
        answer:
          "Paid campaigns can produce enquiries within the first few weeks. Organic growth builds over a few months of consistent posting. We report weekly so you can see what is working as it happens.",
      },
      {
        question: "Can you work with a Kochi business remotely?",
        answer:
          "Yes. Calls and reviews happen online or in person, and content is planned and approved in a shared calendar. Many of our clients across Kerala and the Gulf work with us this way.",
      },
    ],
  },
  {
    slug: "search-engine-optimization",
    h1: "SEO Company in Kochi",
    metaTitle: "SEO Company in Kochi, Kerala",
    metaDescription:
      "SEO for Kochi businesses: local SEO, Google Business Profile, technical fixes, content and links for steady organic enquiries. Free audit call.",
    answer:
      "Insights Marketers is a Kochi-based SEO team. We fix technical issues, build pages around what your buyers actually search, set up local SEO and your Google Business Profile, and earn links, so enquiries from Google keep coming without paying for every click. The founders run the work themselves.",
    kochiAngle:
      "Most Kochi searches are local (\"near me\", area names, \"in Kochi\"), so Google Business Profile, Maps and location-specific pages matter as much as ranking for generic terms. We start with a crawl of your site and a check of how you appear in local results and AI search answers, then fix the biggest gaps first.",
    fit: [
      "Clinics, schools, restaurants, shops and service firms that depend on local search",
      "Companies with a website that gets little traffic or few enquiries",
      "Businesses that want lower reliance on paid ads over time",
    ],
    faqs: [
      {
        question: "How much does SEO cost in Kochi?",
        answer:
          "Cost depends on the size of your site, how competitive your keywords are and whether content and link building are included. We give a written scope after a site audit, not a flat price before we have looked at your site.",
      },
      {
        question: "How long does SEO take to work?",
        answer:
          "Technical and Google Business Profile fixes can help within weeks. Ranking gains for competitive terms usually take a few months, and nobody can honestly promise a position on Google. We report on rankings, traffic and enquiries so progress is visible.",
      },
      {
        question: "Do you do local SEO and Google Business Profile?",
        answer:
          "Yes. Local SEO, Google Business Profile set-up and optimisation, and local citations are part of the service, alongside on-page, technical and content work.",
      },
    ],
  },
  {
    slug: "search-engine-marketing",
    h1: "Google Ads and Performance Marketing in Kochi",
    metaTitle: "Google Ads & Performance Marketing in Kochi",
    metaDescription:
      "Google Ads and paid campaigns for Kochi businesses, built around enquiries and cost per lead, with weekly reports. Free strategy call.",
    answer:
      "Insights Marketers is a Kochi-based studio that runs Google Ads and paid campaigns for businesses in Kerala and the Gulf. We set up targeting, write ads built to earn the click, track enquiries properly and tune spend each week, so your budget is judged on leads and not impressions.",
    kochiAngle:
      "Paid search in Kochi is competitive for courses, clinics, real estate and services, so clicks get expensive fast when targeting is loose. We start with tracking (calls, forms, WhatsApp), narrow the keywords and locations, and cut what does not convert before we scale what does.",
    fit: [
      "Businesses that need enquiries quickly",
      "Advertisers who suspect they are paying for clicks that never convert",
      "Education and service firms with a clear offer and a lead follow-up process",
    ],
    workCategory: { slug: "performance-marketing", label: "performance marketing case studies" },
    faqs: [
      {
        question: "How much should I spend on Google Ads in Kochi?",
        answer:
          "It depends on your keywords, your margins and how many enquiries you need. Ad spend is paid directly to Google and separate from our fee. We suggest a starting budget after keyword research and adjust it once real cost-per-lead data comes in.",
      },
      {
        question: "Do you run Meta (Facebook and Instagram) ads as well?",
        answer:
          "Yes. We run paid social alongside search where it fits, and report both against the same goal: qualified enquiries.",
      },
      {
        question: "How do you track whether the ads work?",
        answer:
          "We set up conversion tracking for forms, calls and WhatsApp clicks before spending, then report cost per lead weekly. If tracking cannot be set up properly, we say so before launching.",
      },
    ],
  },
  {
    slug: "branding",
    h1: "Branding Agency in Kochi",
    metaTitle: "Branding Agency in Kochi",
    metaDescription:
      "Brand identity for Kochi businesses: research, positioning, logo, style guide and storytelling, led by the founders. Book a free call.",
    answer:
      "Insights Marketers is a Kochi-based branding studio. We research your market, define your positioning, design the logo and visual system, and write the style guide and story, so your business looks and sounds like itself everywhere. You work with the founders, not a relay of account managers.",
    kochiAngle:
      "In a city where many competitors look alike, a clear identity is what gets remembered. We start from who you sell to and how you are different, then design to that, and hand over files and a guide your own team or other vendors can actually use.",
    fit: [
      "New businesses in Kochi launching with a blank slate",
      "Established firms whose look no longer matches what they do",
      "Companies that want branding and marketing handled by one team",
    ],
    workCategory: { slug: "branding", label: "branding case studies" },
    faqs: [
      {
        question: "How much does branding cost in Kochi?",
        answer:
          "It depends on whether you need a logo only or a full identity with positioning, guidelines and collateral. We quote in writing after an intro call, with deliverables listed.",
      },
      {
        question: "What will I receive at the end?",
        answer:
          "Typically a logo in every format you need, colour and type choices, a brand style guide and the story or positioning behind them. The exact list is agreed before we start.",
      },
      {
        question: "Can you also handle packaging and social media?",
        answer:
          "Yes. Package design, graphic design and social media marketing run under the same roof, so the identity carries through everything that follows.",
      },
    ],
  },
  {
    slug: "website-development",
    h1: "Website Development Company in Kochi",
    metaTitle: "Website Development Company in Kochi",
    metaDescription:
      "Fast, mobile-friendly, SEO-ready websites and online stores for Kochi businesses, with testing and support after launch. Free quote.",
    answer:
      "Insights Marketers is a Kochi-based studio that designs and builds websites and online stores for businesses in Kerala and the Gulf. Sites are fast, mobile-friendly and SEO-ready from day one, tested before launch and supported after it. The founders plan and review the work themselves.",
    kochiAngle:
      "Most Kochi customers first meet you on a phone, often on a slow connection, so we build for speed and mobile first, and set up the basics Google needs to show you for local searches. Because our marketing team sits alongside the builders, the site is made to convert enquiries, not just to look good.",
    fit: [
      "Businesses launching a first website or an online store",
      "Firms with an old site that is slow, not mobile-friendly or hard to update",
      "Teams that want the site, SEO and ads planned together",
    ],
    workCategory: { slug: "web-app", label: "web and app case studies" },
    faqs: [
      {
        question: "How much does a website cost in Kochi?",
        answer:
          "It depends on the number of pages, whether you need an online store or custom features, and content and design needs. We give a written quote with scope after a short call.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "Simple sites take a few weeks and larger builds or stores take longer. The timeline depends mostly on how quickly content and approvals reach us, and we agree it before we start.",
      },
      {
        question: "Will my website be ready for SEO?",
        answer:
          "Yes. Page structure, speed, mobile layout and the technical basics are built in, and we can continue with SEO and content once the site is live.",
      },
    ],
  },
  {
    slug: "app-development",
    h1: "Mobile App Development Company in Kochi",
    metaTitle: "Mobile App Development Company in Kochi",
    metaDescription:
      "iOS, Android and cross-platform apps for Kochi businesses: design, backend, store submission and updates. Free consultation.",
    answer:
      "Insights Marketers is a Kochi-based studio that designs and builds iOS, Android and cross-platform apps for businesses in Kerala and the Gulf. We cover design, backend, App Store and Play Store submission and updates after launch, with the founders involved throughout.",
    kochiAngle:
      "Kochi's startups, clinics, schools and service businesses increasingly want booking, ordering or customer apps of their own. We start by checking whether you need an app at all or whether a mobile-friendly site would do, and build only what your users will actually open.",
    fit: [
      "Startups building a first version of a product",
      "Businesses that want booking, ordering or membership on customers' phones",
      "Companies that need an app connected to their existing systems",
    ],
    workCategory: { slug: "web-app", label: "web and app case studies" },
    faqs: [
      {
        question: "How much does app development cost in Kochi?",
        answer:
          "It depends on the platforms, the number of screens, and the backend and integrations required. We scope the app in writing after a discovery call, so you see what is included before committing.",
      },
      {
        question: "Do you build for both iPhone and Android?",
        answer:
          "Yes. We build native iOS and Android apps or one cross-platform app, depending on what your product needs and your budget.",
      },
      {
        question: "Do you publish the app on the App Store and Play Store?",
        answer:
          "Yes. Store submission and the updates that follow launch are part of the service.",
      },
    ],
  },
];

export const KOCHI_SLUGS = KOCHI_SERVICES.map((s) => s.slug);
