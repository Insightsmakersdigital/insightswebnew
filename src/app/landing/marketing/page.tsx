import type { Metadata } from "next";
import "../../../components/intersmart/tw.css";
import "../../../components/intersmart/intersmart.css";
import WebEffects from "../../../components/webapp/WebEffects";
import { LandingProvider } from "../../../components/intersmart/landing";
import { Header, Hero, Partners, WhyFails } from "../../../components/intersmart/top";
import { Services, CaseStudies, WhyChoose, Advantage } from "../../../components/intersmart/mid";
import { SpeakExperts, Faq, Company, Footer, FloatingCta } from "../../../components/intersmart/bottom";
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
      <main id="top" className="ism relative min-h-screen">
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
