import Link from "next/link";
import { SITE_SHORT, SITE_NAME, SOCIAL_LINKS } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer panel-light">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <img src="/logo.webp" alt={SITE_SHORT} className="brand-logo" width={400} height={120} />
          </Link>
          <p>Digital marketing, branding & web development studio, based in Kerala.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <div>
            <p className="footer-nav-heading">Studio</p>
            <Link href="/about">About</Link>
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/landing/marketing">Digital marketing in Kochi</Link>
            <Link href="/landing/web-app">Web &amp; app development in Kochi</Link>
          </div>
          <div>
            <p className="footer-nav-heading">Socials</p>
            {SOCIAL_LINKS.map((social) => (
              <a href={social.href} target="_blank" rel="noopener noreferrer" key={social.href}>
                {social.label}
              </a>
            ))}
          </div>
          <div>
            <p className="footer-nav-heading">Legal</p>
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms-of-service">Terms of service</Link>
          </div>
        </nav>
      </div>
      <div className="wrap footer-bottom">
        <p>
          © <span id="year"></span> {SITE_NAME}. All rights reserved.
        </p>
        <button className="to-top" id="toTop" aria-label="Back to top">
          ↑
        </button>
      </div>
    </footer>
  );
}
