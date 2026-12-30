import type { Metadata } from "next";
import "../../../components/intersmart/tw.css";
import "../../../components/intersmart/intersmart.css";
import WebEffects from "../../../components/webapp/WebEffects";
import { Header, Hero, Partners, WhyFails } from "../../../components/intersmart/top";
import { Services, CaseStudies, WhyChoose, Advantage } from "../../../components/intersmart/mid";
import { SpeakExperts, Faq, Company, Footer, FloatingCta } from "../../../components/intersmart/bottom";
import { shareCard } from "../../../data/shareCard";

// Ad landing page, also open to search engines and listed in the sitemap.
export const metadata: Metadata = {
  ...shareCard("web-app"),
  alternates: { canonical: "/landing/web-app/" },
  title: "Web & App Development Company in Kochi",
  description:
    "Kochi web design and mobile app development: custom websites, iOS and Android apps and online stores for businesses in Kerala and the Gulf. Get a free quote.",
};

export default function WebAppLandingPage() {
  return (
    <main id="top" className="ism relative min-h-screen">
      <WebEffects page="web-app" />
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
  );
}
