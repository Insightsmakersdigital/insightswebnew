/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import "../../../../components/landing-page/tw.css";
import "../../../../components/landing-page/landing-page.css";
import { BRAND, EMAIL, I, PHONES } from "../../../../components/landing-page/data";
import { Footer } from "../../../../components/landing-page/bottom";
import { LandingProvider } from "../../../../components/landing-page/landing";

export const metadata: Metadata = {
  alternates: { canonical: "/landing/marketing/privacy-policy/" },
  title: "Privacy Policy: Marketing Enquiries",
  robots: { index: false, follow: false },
};

const h2 = "mt-10 text-[22px] font-medium";
const p = "mt-3 text-[15px] font-light leading-[1.6]";
const ul = "mt-3 list-disc space-y-2 pl-5 text-[15px] font-light leading-[1.6]";
const a = "underline";
const out = { className: a, target: "_blank", rel: "noopener noreferrer" };

export default function MarketingPrivacyPage() {
  return (
    <main className="lpg relative min-h-screen bg-[#f5f7fb] text-black">
      <header className="lpg-wrap flex h-[90px] items-center justify-between">
        <a href="/landing/marketing/" aria-label={BRAND}>
          <img src={I("logo.png")} alt={BRAND} className="h-[44px] w-auto brightness-0" />
        </a>
        <a href="/landing/marketing/" className="text-[13px] underline">Back to marketing</a>
      </header>

      <article className="lpg-wrap max-w-[800px] pb-[70px] pt-[30px]">
        <h1 className="text-[clamp(34px,5vw,56px)] font-normal leading-[1.05]">Privacy Policy</h1>
        <p className={p}>Last updated: 26 December 2026</p>
        <p className={p}>
          {BRAND} is a studio in Kochi, Kerala that handles social media, SEO, Google and social ads, video and branding. This
          policy explains what happens to your information when you visit our marketing page or send us an
          enquiry.
        </p>

        <h2 className={h2}>What we collect</h2>
        <ul className={ul}>
          <li><b className="font-medium">Your enquiry:</b> your name, phone or WhatsApp number, email address and what you tell us about your business and marketing goals.</li>
          <li><b className="font-medium">Your visit:</b> the pages you view, the buttons you click, your browser, device type and IP address.</li>
          <li><b className="font-medium">How you found us:</b> the site or advertisement that brought you here, including campaign tags and Google Ads click IDs.</li>
        </ul>

        <h2 className={h2}>Why we use it</h2>
        <ul className={ul}>
          <li>To reply to you, understand your goals and send a quote.</li>
          <li>To plan, run and report on your marketing if you work with us.</li>
          <li>To see which of our advertisements bring enquiries, so we can spend our budget sensibly.</li>
          <li>To keep the page working well and block spam.</li>
        </ul>

        <h2 className={h2}>Cookies and advertising</h2>
        <p className={p}>
          This page uses cookies and similar technology from Google Analytics and Google Ads. They tell us how the page
          is used and whether an advertisement led to an enquiry.
        </p>
        <p className={p}>
          We also use remarketing. After you visit, you may see our marketing service advertisements on other
          websites and apps. Third-party vendors, including Google, use cookies or device identifiers to show these
          advertisements based on your earlier visits to our website.
        </p>
        <p className={p}>
          You are in control of this. You can change the ads you see in{" "}
          <a href="https://adssettings.google.com/" {...out}>Google Ads Settings</a>, opt out of other vendors through the{" "}
          <a href="https://optout.networkadvertising.org/" {...out}>Network Advertising Initiative</a>, turn off Google
          Analytics with its <a href="https://tools.google.com/dlpage/gaoptout" {...out}>browser add-on</a>, or block
          cookies in your browser.
        </p>

        <h2 className={h2}>Who we share it with</h2>
        <p className={p}>
          We do not sell your information. We share it only with the services that help us run this page: Web3Forms,
          which delivers your enquiry to our email; Google, for analytics and advertising; and WhatsApp, if you message
          us there. We may also disclose it where the law requires.
        </p>

        <h2 className={h2}>How long we keep it</h2>
        <p className={p}>
          We keep enquiry and client information only as long as we need it to serve you and meet our legal duties. Our
          form sends your details over an encrypted (HTTPS) connection, though no online system is completely secure.
        </p>

        <h2 className={h2}>Your rights</h2>
        <p className={p}>
          You can ask to see, correct or delete your information, or ask us to stop contacting you. Email{" "}
          <a href={`mailto:${EMAIL}`} className={a}>{EMAIL}</a> and we will reply within 30 days.
        </p>

        <h2 className={h2}>Children</h2>
        <p className={p}>Our services are for businesses. We do not knowingly collect information from anyone under 18.</p>

        <h2 className={h2}>Changes to this policy</h2>
        <p className={p}>When we update this policy, we will post the new version here with a new date.</p>

        <h2 className={h2}>Contact</h2>
        <p className={p}>
          {BRAND}, Kochi, Kerala, India
          <br />
          Email: <a href={`mailto:${EMAIL}`} className={a}>{EMAIL}</a>
          <br />
          Phone: <a href={PHONES[0].tel} className={a}>{PHONES[0].display}</a>
        </p>
      </article>

      <LandingProvider variant="marketing">
        <Footer />
      </LandingProvider>
    </main>
  );
}
