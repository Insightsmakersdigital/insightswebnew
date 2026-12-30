import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { SERVICES, WORK_CATEGORIES } from "../data/site";

export const dynamic = "force-static";

// Same origin as layout.tsx's metadataBase and robots.ts.
const SITE_URL = "https://www.insightsmarketers.com";

const git = (args: string) => execSync(`git ${args}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

// Date of the last commit that touched a page's sources. Left out when git
// can't say truthfully (no git, or a shallow clone), since Google ignores
// sitemap dates it finds unreliable.
function lastModified(...files: string[]) {
  try {
    if (git("rev-parse --is-shallow-repository") !== "false") return undefined;
    return git(`log -1 --format=%cI -- ${files.map((f) => `"${f}"`).join(" ")}`) || undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const DATA = "src/data/site.ts";
  const LANDING = "src/components/intersmart";

  // [path, the files its content comes from]. Trailing slashes match
  // next.config's trailingSlash: true, so every listed URL is the canonical
  // one, not a redirect.
  const routes: [string, string[]][] = [
    ["/", ["src/app/page.tsx", DATA]],
    ...["about", "contact", "team", "services", "work"].map(
      (p): [string, string[]] => [`/${p}/`, [`src/app/${p}/page.tsx`, DATA]],
    ),
    ["/landing/web-app/", ["src/app/landing/web-app/page.tsx", LANDING]],
    ["/landing/marketing/", ["src/app/landing/marketing/page.tsx", LANDING]],
    ...SERVICES.map((s): [string, string[]] => [`/services/${s.slug}/`, ["src/app/services/[slug]/page.tsx", DATA]]),
    // One page per work category; individual projects open as popups on
    // these pages, so they have no URL of their own to list.
    ...WORK_CATEGORIES.map((c): [string, string[]] => [`/work/${c.slug}/`, ["src/app/work/[service]/page.tsx", DATA]]),
  ];

  return routes.map(([path, files]) => ({ url: `${SITE_URL}${path}`, lastModified: lastModified(...files) }));
}
