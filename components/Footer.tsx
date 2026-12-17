import Link from "next/link";
import {
  FOOTER_CONTENT,
  CONTACT_CONTENT,
  SERVICES_CONTENT,
} from "@/data/siteContent";

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <b>{FOOTER_CONTENT.brand}</b>
          <span>{FOOTER_CONTENT.tagline}</span>
          <span className="footer-areas">{FOOTER_CONTENT.serviceAreas}</span>
        </div>
        <div>
          <b>Pages</b>
          {FOOTER_CONTENT.pages.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.label}
            </Link>
          ))}
        </div>
        <div>
          <b>Services</b>
          {SERVICES_CONTENT.items.map((service) => (
            <Link key={service.slug} href={service.href}>
              {service.title}
            </Link>
          ))}
        </div>
        <div>
          <b>Contact</b>
          <a href={`mailto:${CONTACT_CONTENT.email}`}>{CONTACT_CONTENT.email}</a>
          <span>{FOOTER_CONTENT.location}</span>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        Tesfay Stucco
      </div>
      <div className="footer-legal">
        <small>{FOOTER_CONTENT.copyright}</small>
        <small>{FOOTER_CONTENT.location}</small>
      </div>
    </footer>
  );
}
