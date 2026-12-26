/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import "../../../../components/intersmart/tw.css";
import "../../../../components/intersmart/intersmart.css";
import { BRAND, EMAIL, I, PHONES } from "../../../../components/intersmart/data";
import { Footer } from "../../../../components/intersmart/bottom";

export const metadata: Metadata = {
  alternates: { canonical: "/landing/web-app/privacy-policy/" },
  title: "Privacy Policy: Web & App Development Enquiries",
  robots: { index: false, follow: false },
};

const h2 = "mt-10 text-[22px] font-medium";
const p = "mt-3 text-[15px] font-light leading-[1.6]";
const ul = "mt-3 list-disc space-y-2 pl-5 text-[15px] font-light leading-[1.6]";
const a = "underline";
const out = { className: a, target: "_blank", rel: "noopener noreferrer" };

export default function WebAppPrivacyPage() {
  return (
    <main className="ism relative min-h-screen bg-[#f5f7fb] text-black">
      <header className="ism-wrap flex h-[90px] items-center justify-between">
        <a href="/landing/web-app/" aria-label={BRAND}>
          <img src={I("logo.png")} alt={BRAND} className="h-[44px] w-auto brightness-0" />
        </a>
        <a href="/landing/web-app/" className="text-[13px] underline">Back to web &amp; app development</a>
      </header>

      <article className="ism-wrap max-w-[800px] pb-[70px] pt-[30px]">
        <h1 className="text-[clamp(34px,5vw,56px)] font-normal leading-[1.05]">Privacy Policy</h1>
        <p className={p}>Last updated: 26 December 2026</p>
        <p className={p}>
          This policy covers our web and app development page. {BRAND}, a studio based in Kochi, Kerala, runs this page and
          is responsible for the information collected on it.
        </p>

        <h2 className={h2}>What we collect</h2>
        <ul className={ul}>
          <li><b className="font-medium">Details you give us:</b> your name, phone or WhatsApp number, business email and anything you write about your project.</li>
          <li><b className="font-medium">How you reached us:</b> the page you used, the site that referred you and campaign details in the link you followed, such as UTM tags or a Google Ads click ID.</li>
          <li><b className="font-medium">How you use the page:</b> pages viewed, buttons clicked, browser and device type, IP address and similar technical data, collected with cookies and similar technology.</li>
        </ul>

        <h2 className={h2}>How we use it</h2>
        <ul className={ul}>
          <li>To call, message or email you about your enquiry and prepare a quote.</li>
          <li>To deliver the work if you become a client.</li>
          <li>To measure which advertisements lead to enquiries.</li>
          <li>To advertise our services online, including to people who have visited this page.</li>
          <li>To improve the page and protect it from spam and fraud.</li>
        </ul>

        <h2 className={h2}>Advertising and cookies</h2>
        <p className={p}>
          We use Google Tag Manager to load tags from Google Analytics and Google Ads. We use what they record to measure
          our advertisements and to show advertisements to people who have visited this page.
        </p>
        <ul className={ul}>
          <li>Third-party vendors, including Google, show our advertisements on sites across the internet.</li>
          <li>Third-party vendors, including Google, use cookies and/or device identifiers to serve advertisements based on your past visits to this website.</li>
          <li>We do not send your name, phone number or email address to Google through our advertising audience tags.</li>
        </ul>

        <h2 className={h2}>How to opt out</h2>
        <ul className={ul}>
          <li>Turn off personalised advertising from Google in <a href="https://adssettings.google.com/" {...out}>Google Ads Settings</a>.</li>
          <li>Opt out of other vendors’ cookies on the <a href="https://optout.networkadvertising.org/" {...out}>Network Advertising Initiative opt-out page</a>.</li>
          <li>Stop Google Analytics from recording your visits with the <a href="https://tools.google.com/dlpage/gaoptout" {...out}>Google Analytics opt-out add-on</a>.</li>
          <li>Block or delete cookies in your browser settings, or limit ad tracking in your phone’s settings.</li>
        </ul>
        <p className={p}>
          Google explains how it handles this data on its <a href="https://business.safety.google/privacy/" {...out}>Business Data Responsibility page</a>.
        </p>

        <h2 className={h2}>Who receives your information</h2>
        <ul className={ul}>
          <li>Web3Forms, which delivers the enquiry form to our email.</li>
          <li>Google, which provides our analytics, tag management and advertising tools.</li>
          <li>WhatsApp, if you choose to message us there.</li>
          <li>Authorities, where the law requires it.</li>
        </ul>
        <p className={p}>We do not sell your information.</p>

        <h2 className={h2}>Security and retention</h2>
        <p className={p}>
          The form sends your details over an encrypted (HTTPS) connection. We keep enquiry and client information only as
          long as we need it to serve you and to meet legal obligations. No method of storage or transmission is
          completely secure.
        </p>

        <h2 className={h2}>Your choices and rights</h2>
        <p className={p}>
          You can ask us for a copy of your information, ask us to correct or delete it, or ask us to stop contacting you.
          Write to <a href={`mailto:${EMAIL}`} className={a}>{EMAIL}</a> and we will reply within 30 days.
        </p>

        <h2 className={h2}>Children</h2>
        <p className={p}>This page is for businesses and is not meant for children. We do not knowingly collect information from anyone under 18.</p>

        <h2 className={h2}>Changes</h2>
        <p className={p}>If we change this policy, we will post the new version here with a new date.</p>

        <h2 className={h2}>Contact</h2>
        <p className={p}>
          {BRAND}, Kochi, Kerala, India
          <br />
          Email: <a href={`mailto:${EMAIL}`} className={a}>{EMAIL}</a>
          <br />
          Phone: <a href={PHONES[0].tel} className={a}>{PHONES[0].display}</a>
        </p>
      </article>

      <Footer />
    </main>
  );
}
