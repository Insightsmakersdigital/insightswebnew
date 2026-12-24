// Layout comes from the Inter Smart landing page; every word and picture below
// is Insights Marketers content (see insightswebnew/content.txt and src/data/site.ts).

export const A = (name: string) => `/sites/intersmart/images/${encodeURIComponent(name)}`; // layout assets (icons, backgrounds)
export const I = (path: string) => `/sites/insights/${path.split("/").map(encodeURIComponent).join("/")}`; // Insights content

export const BRAND = "Insights Marketers";
export const WA =
  "https://wa.me/917012151014?text=" + encodeURIComponent("Hi, I'm interested in a website/app. My budget is ___.");
export const PHONES = [
  { display: "+91 70121 51014", tel: "tel:+917012151014" },
  { display: "+91 97466 55279", tel: "tel:+919746655279" },
  { display: "+91 98955 36633", tel: "tel:+919895536633" },
] as const;
export const TEL = PHONES[0].tel;
export const EMAIL = "dm@insightsmarketers.com";

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/insights-marketers/home/", icon: "ft-social-3.svg" },
  { label: "Facebook", href: "https://www.facebook.com/insights.marketers/", icon: "ft-social-1.svg" },
  { label: "Instagram", href: "https://www.instagram.com/insightsmarketers/", icon: "ft-social-2.svg" },
] as const;

/** Hero bottom-right carousel: ways to reach the studio (replaces the office cards). */
export const reach = [
  { img: "home-projects/web-app-development.webp", title: "Call us", line: "+91 70121 51014", cta: "Call Now", href: PHONES[0].tel },
  { img: "home-projects/brand-identity.webp", title: "Call us", line: "+91 97466 55279", cta: "Call Now", href: PHONES[1].tel },
  { img: "home-projects/social-media-management.webp", title: "WhatsApp", line: "Message the founders", cta: "Chat Now", href: WA },
  { img: "home-projects/packaging-design.webp", title: "Email", line: EMAIL, cta: "Write to us", href: `mailto:${EMAIL}` },
] as const;

export const partners = [
  "logos/arena-animation-kannur.webp", "logos/arena-animation-thrissur.webp", "logos/arena-animation-thiruvananthapuram.webp",
  "logos/arena-animation-koramangala.webp", "logos/beyond-borders.webp", "logos/zica-calicut-smm.webp",
  "logos/la-via-deux-smm.webp", "logos/golden-hill-smm.webp", "logos/clear-2-start.webp", "logos/dhub.webp",
  "logos/palqar.webp", "webapp/ikon-engineering/icon.webp", "webapp/dezwell-website/icon.webp",
  "webapp/beyond-borders-web-app/icon.webp",
] as const;

export const fails = [
  { n: "01", a: "Site is ", b: "Too Slow" },
  { n: "02", a: "Losing ", b: "Valuable Leads" },
  { n: "03", a: "Poor ", b: "User Experience" },
  { n: "04", a: "High ", b: "Bounce Rates" },
] as const;

export const services = [
  {
    tab: "Website Development",
    title: "Websites",
    items: [
      ["UX/UI Design", "A site designed around how people navigate and decide, not just look."],
      ["Front-End & Back-End Development", "Custom-built for performance, not a bloated template stitched together."],
      ["E-Commerce Integration", "Stores built to convert, from product pages through checkout."],
      ["Testing & Maintenance", "Every build tested on real devices before launch, with support after it goes live."],
    ],
  },
  {
    tab: "App Development",
    title: "Apps",
    items: [
      ["iOS & Android Apps", "Native or one cross-platform codebase, whichever fits your budget and reach."],
      ["App UX/UI Design", "Screens designed around how people actually use a phone."],
      ["Backend & API Integration", "Real data, real accounts and real payments, connected."],
      ["Store Launch & Updates", "App Store and Play Store submission handled, with updates after launch."],
    ],
  },
  {
    tab: "Branding",
    title: "Branding",
    items: [
      ["Corporate Branding & Identity", "Market research, audience positioning, logo design, value propositions and brand storytelling."],
      ["Package Designing", "Packaging engineered to command shelf presence, with print-ready dielines."],
      ["Graphic Designing", "Logos, brochures, business cards, infographics and social media graphics."],
      ["Style Guides", "Corporate style guides that keep every touchpoint consistent across a product range."],
    ],
  },
  {
    tab: "Social Media",
    title: "Social Media",
    items: [
      ["Content Strategy", "Tailored content built to reach over 5 billion social media users worldwide."],
      ["Paid Social Advertising", "Campaigns designed to generate qualified leads, not just reach."],
      ["Community Engagement", "Build an active customer community around your brand."],
      ["Performance Auditing", "Track what works, report it plainly and tune it continuously."],
    ],
  },
  {
    tab: "SEO & Ads",
    title: "SEO & Ads",
    items: [
      ["Keyword Research", "High-intent keyword research behind every page and campaign."],
      ["Technical & On-Page SEO", "Website architecture and technical bottlenecks fixed for compounding organic growth."],
      ["Local SEO", "Google Business Profile and local search work that gets you found nearby."],
      ["Search Engine Marketing", "Targeted Google Ads campaigns so every rupee spent drives measurable leads."],
    ],
  },
  {
    tab: "Video & Content",
    title: "Video & Content",
    items: [
      ["Corporate & UGC Video", "Corporate messaging and user-generated content built for social media."],
      ["Product Demos & Explainers", "Product demos and explainer animations that make an offer easy to grasp."],
      ["Testimonials & Podcasts", "Customer testimonials and podcast video setups optimized for YouTube."],
      ["Content Marketing", "Blogs, newsletters and digital media that build long-term brand authority."],
    ],
  },
] as const;

/** Instagram posts shown in "Our Services", in this order. Add a link's code to add one. */
export const reels = [
  "reel/Dg-MbXZhO4R",
  "p/DgAZShEhpa_",
  "reel/DfcSvvqhhKA",
  "reel/DfFLBGKht9Z",
] as const;

export const serviceFacts = [
  ["Mobile-first", "tested on real devices"],
  ["SEO-ready", "structured to rank"],
  ["Post-launch", "support included"],
] as const;

export const caseStudies = [
  {
    title: "Arena Animation: one brand, three campuses",
    blurb:
      "Three campuses, three slightly different logos, and a website that hadn't been touched since the first one opened. One identity system and a website rebuilt around the enquiry flow.",
    hero: "work/smm/arena-animation-thrissur.webp",
    thumbs: ["work/smm/arena-animation-kannur.webp", "work/smm/arena-animation-thiruvananthapuram.webp", "work/performance-marketing/arena-animation-thrissur-performance-marketing.webp"],
    logo: "logos/arena-animation-thrissur.webp",
    big: "60%",
    bigLabel: "more enquiries",
    small: "3",
    smallLabel: "Campuses, one identity",
  },
  {
    title: "IKON Engineering: a machine shop's website",
    blurb: "Website for a machine shop and engineering workshop in Sharjah. Clients check the website before they call.",
    hero: "webapp/ikon-engineering/home-1.webp",
    thumbs: ["webapp/ikon-engineering/home-2.webp", "webapp/ikon-engineering/home-3.webp", "work/web-app/ikon-engineering.webp"],
    logo: "webapp/ikon-engineering/icon.webp",
    big: "4",
    bigLabel: "pages designed",
    small: "Sharjah",
    smallLabel: "Home, About, Capabilities, Industries",
  },
  {
    title: "Dezwell: trust built into every page",
    blurb: "Website for a refurbished laptop seller in Dubai, where the job is answering the question a buyer is too polite to ask.",
    hero: "webapp/dezwell-website/home-1.webp",
    thumbs: ["webapp/dezwell-website/home-2.webp", "webapp/dezwell-website/home-3.webp", "work/branding/dezwell.webp"],
    logo: "webapp/dezwell-website/icon.webp",
    big: "4",
    bigLabel: "pages designed",
    small: "Dubai",
    smallLabel: "Home, About, Quality, Services",
  },
  {
    title: "Beyond Borders: a student and loan tracking app",
    blurb: "Manage student loans, track payments and stay on top of dues, with every student, loan and payment in one place.",
    hero: "work/web-app/beyond-borders-web-app.webp",
    heroFit: "contain",
    thumbs: ["webapp/beyond-borders-web-app/dashboard.webp", "webapp/beyond-borders-web-app/students.webp", "webapp/beyond-borders-web-app/payments.webp"],
    logo: "webapp/beyond-borders-web-app/icon.webp",
    big: "1",
    bigLabel: "place for every lead",
    small: "App",
    smallLabel: "Dashboard, students, payments",
  },
] as const;

export const whyTabs = [
  "Clients & Testimonials", "Results", "Services & Pillars", "Why We're Different", "Industries We Serve",
] as const;

export const results = [
  ["60+", "brands", "we have worked with, from education to engineering to retail."],
  ["10", "industries", "from schools and hotels to machine shops and online stores."],
  ["9", "disciplines", "across Marketing, Branding and Build, all under one roof."],
] as const;

export const pillars = [
  ["Marketing", ["Social Media Marketing", "Search Engine Optimization", "Search Engine Marketing (PPC)", "Content Marketing"]],
  ["Branding", ["Corporate Branding & Identity", "Package Designing", "Graphic Designing"]],
  ["Build", ["Website Development", "Video Production"]],
] as const;

export const different = [
  ["You work with us. Not an account manager.", "Clients aren't funneled through a layer of go-betweens; they work with the founders and specialists directly."],
  ["One studio, not stitched-together vendors", "Marketing, Branding and Build: nine disciplines under one roof, chosen to work together."],
  ["We plan before we design", "Developing strategy before designing a single pixel."],
  ["We measure, and say what's real", "Metrics tracked transparently, and honest about which disciplines have shipped work and which don't yet."],
] as const;

export const industries = [
  "Education", "Hospitality", "Events", "Adventure & Travel", "Engineering",
  "Retail & E-commerce", "Food & FMCG", "Professional Services", "Fashion", "Fitness & Wellness",
] as const;

export const advantages = [
  ["60+", "Brands We Have Worked With", "From education to engineering to retail, across Kerala and the Gulf."],
  ["10", "Industries We Build For", "Education, hospitality, engineering, retail, food, fashion and more."],
  ["9", "Disciplines, Three Pillars", "Marketing, Branding and Build working synchronously toward business growth."],
  ["100%", "Custom-Built Websites", "Designed and coded around your business, not a template with your logo on it."],
  ["", "Made for Phones First", "Every build is tested on real devices before it goes live."],
  ["", "Ready to Be Found", "Structured for search from day one, so Google can read and rank your pages."],
  ["", "Built to Bring Enquiries", "Call, WhatsApp and form actions placed where visitors decide."],
  ["", "Support After Launch", "We stay on after go-live to maintain and improve the site."],
] as const;
