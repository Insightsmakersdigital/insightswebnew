import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_DESCRIPTION, SITE_SHORT, CONTACT, SOCIAL_LINKS } from "../data/site";
import SiteChrome from "../components/SiteChrome";
import IntroLoader from "../components/IntroLoader";

// Downloaded at build time and served from our own domain, so no
// render-blocking request to Google Fonts.
const inter = Inter({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-inter" });

const SITE_URL = "https://www.insightsmarketers.com";
const DEFAULT_OG_IMAGE = "/og-default.jpg";

// Business details for search engines. Only facts the site already states.
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  email: CONTACT.email,
  telephone: CONTACT.phones[0],
  foundingDate: "2024",
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  sameAs: SOCIAL_LINKS.map((link) => link.href.replace(/home\/$/, "")),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // Lets Google show full-size image previews in results and Discover.
  robots: { "max-image-preview": "large" },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: lets Next switch off the CSS smooth scroll while
    // changing pages, so a new page starts at the top without scrolling there.
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable}>
      <head>
        {/* The server answers on both hostnames, so send the bare domain to the
            canonical www one. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(location.hostname==="insightsmarketers.com")location.replace("${SITE_URL}"+location.pathname+location.search+location.hash)`,
          }}
        />
        {/* Google Tag Manager (container GTM-WMW55T7S), first in <head> as
            Google asks, so it's on every statically exported page. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WMW55T7S"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'GTM-M2WPVJLF');\ngtag('config', 'AW-18650198698');",
          }}
        />
        {/* Google tag for Google Ads (account AW-18650198698). The conversion
            event itself is in components/webapp/leadUtils.ts. */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GTM-M2WPVJLF"></script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
        {/* Agentic Resource Discovery manifest (public/.well-known/ard.json). */}
        <link rel="ard" href="/.well-known/ard.json" />
        {/* Inter Display isn't on Google Fonts as its own family, so it's
            self-hosted -- see the @font-face block at the top of global.css
            and the woff2 files in public/fonts/. Preloading the weight the
            hero wordmark uses (800, the page's LCP element) avoids a flash
            of the fallback font on the very first paint. */}
        <link rel="preload" href="/fonts/InterDisplay-ExtraBold.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      {/* suppressHydrationWarning: some browser extensions (e.g. ColorZilla's
          `cz-shortcut-listen`) inject attributes onto <body> before React
          hydrates. That's a real, expected mismatch between server and
          client markup that we don't control and can't avoid -- the
          standard fix is to tell React not to warn about attributes on
          this specific node, not to "fix" a bug that isn't ours. */}
      <body suppressHydrationWarning>
        {/* See IntroLoader.tsx for the loader's full markup/animation rationale. */}
        <IntroLoader brand={SITE_SHORT} />

        <div className="noise-overlay" aria-hidden="true"></div>
        <div className="cta-glow" id="ctaGlow" aria-hidden="true"></div>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {children}

        <SiteChrome />
      </body>
    </html>
  );
}
