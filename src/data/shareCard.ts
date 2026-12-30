import type { Metadata } from "next";
import { SITE_NAME } from "./site";

// The picture shown when a page's link is pasted into WhatsApp, LinkedIn and
// the like. Files are in public/og (1200x630). A page's openGraph replaces the
// layout's whole object, so siteName and type are repeated here.
export function shareCard(name: string): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [`/og/${name}.jpg`];
  return {
    openGraph: { siteName: SITE_NAME, type: "website", images },
    twitter: { card: "summary_large_image", images },
  };
}
