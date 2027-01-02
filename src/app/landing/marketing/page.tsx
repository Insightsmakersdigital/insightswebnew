import type { Metadata } from "next";
import "../../../components/landing-page/tw.css";
import "../../../components/landing-page/landing-page.css";
import WebEffects from "../../../components/webapp/WebEffects";
import { LandingProvider } from "../../../components/landing-page/landing";
import { Header, Hero, Partners, WhyFails } from "../../../components/landing-page/top";
import { Services, CaseStudies, WhyChoose, Advantage } from "../../../components/landing-page/mid";
import { SpeakExperts, Faq, Company, Footer, FloatingCta } from "../../../components/landing-page/bottom";
import { shareCard } from "../../../data/shareCard";

// Ad landing page, also open to search engines and listed in the sitemap.
export const metadata: Metadata = {
  ...shareCard("marketing"),
  alternates: { canonical: "/landing/marketing/" },
  title: "Digital Marketing Company in Kochi",
  description:
    "Kochi digital marketing agency: social media, performance ads, SEO, video and branding for businesses in Kerala and the Gulf, run by the founders.",
};

export default function MarketingLandingPage() {
  return (
    <LandingProvider variant="marketing">
      <main id="top" className="lpg relative min-h-screen">
        <WebEffects page="marketing" />
        <Header />
        <Hero />
        <Partners />
        <WhyFails />
        <Services />
        <CaseStudies />
        <WhyChoose />
        <Advantage />
        <SpeakExperts />
        <Faq />
        <Company />
        <Footer />
        <FloatingCta />
      </main>
    </LandingProvider>
  );
}
