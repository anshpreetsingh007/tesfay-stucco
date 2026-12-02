import { FOOTER_CONTENT, CONTACT_CONTENT } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer>
      <div>
        <b>{FOOTER_CONTENT.brand}</b>
        {FOOTER_CONTENT.tagline}
      </div>
      <div>
        <b>Pages</b>
        {FOOTER_CONTENT.pages.map((page) => (
          <a key={page.href} href={page.href}>
            {page.label}
          </a>
        ))}
      </div>
      <div>
        <b>Contact</b>
        <a href={`mailto:${CONTACT_CONTENT.email}`}>{CONTACT_CONTENT.email}</a>
        <span>{FOOTER_CONTENT.location}</span>
      </div>
      <small>{FOOTER_CONTENT.copyright}</small>
    </footer>
  );
}
