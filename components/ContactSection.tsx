import { CONTACT_CONTENT } from "@/data/siteContent";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg ov graded-media"
      style={{ backgroundImage: `url(${CONTACT_CONTENT.backgroundImage})` }}
    >
      <h2>{CONTACT_CONTENT.heading}</h2>
      <a className="btn" href={`mailto:${CONTACT_CONTENT.email}`}>
        {CONTACT_CONTENT.ctaLabel}
      </a>
    </section>
  );
}
