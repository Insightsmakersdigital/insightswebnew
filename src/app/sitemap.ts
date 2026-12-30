import type { MetadataRoute } from "next";
import { SERVICES, WORK_CATEGORIES } from "../data/site";

export const dynamic = "force-static";

// Same origin as layout.tsx's metadataBase and robots.ts.
const SITE_URL = "https://www.insightsmarketers.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about/",
    "/contact/",
    "/team/",
    "/services/",
    "/work/",
    "/landing/web-app/",
    "/landing/marketing/",
  ];

  const serviceRoutes = SERVICES.map((s) => `/services/${s.slug}/`);
  // One page per work category; individual projects open as popups on
  // these pages, so they have no URL of their own to list.
  const workRoutes = WORK_CATEGORIES.map((c) => `/work/${c.slug}/`);

  // Trailing slashes match next.config's trailingSlash: true, so every
  // listed URL is the canonical one, not a redirect.
  return [...staticRoutes, ...serviceRoutes, ...workRoutes].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
