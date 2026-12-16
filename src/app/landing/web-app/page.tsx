import type { Metadata } from "next";
import "../../../components/intersmart/tw.css";
import "../../../components/intersmart/intersmart.css";
import WebEffects from "../../../components/webapp/WebEffects";
import { Header, Hero, Partners, WhyFails } from "../../../components/intersmart/top";
import { Services, CaseStudies, WhyChoose, Advantage } from "../../../components/intersmart/mid";
import { SpeakExperts, Faq, Company, Footer, FloatingCta } from "../../../components/intersmart/bottom";

// Paid-traffic landing page: kept out of search results and the sitemap.
export const metadata: Metadata = {
  alternates: { canonical: "/landing/web-app/" },
  title: "Website and app development in Kochi",
  description: "Custom websites and apps built in Kochi for businesses in Kerala and the Gulf. Get a quote.",
  robots: { index: false, follow: false },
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
