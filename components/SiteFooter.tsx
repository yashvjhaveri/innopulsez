import Link from "next/link";
import { address, contactEmail, navLinks } from "@/lib/content";
import { services } from "@/lib/services";
import { Wordmark } from "./PulseMark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-about">
          <Wordmark />
          <p>Custom software, ERPs, automation, dashboards, websites, apps and AI agents, built by one team.</p>
          <a href={`mailto:${contactEmail}`} className="text-link">
            {contactEmail}
          </a>
          <address>
            {address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="nav-link">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {[...navLinks, { href: "/contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nav-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="shell footer-end">© Innopulsez. All rights reserved.</div>
    </footer>
  );
}
