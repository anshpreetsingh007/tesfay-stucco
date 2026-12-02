import { CONTACT_CONTENT } from "@/data/siteContent";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg ov graded-media"
      style={{ backgroundImage: `url(${CONTACT_CONTENT.backgroundImage})` }}
    >
      <div className="contact-inner">
        <h2 data-reveal="">{CONTACT_CONTENT.heading}</h2>
        <div className="contact-rule" aria-hidden="true" />
        <a className="btn btn-light" href={`mailto:${CONTACT_CONTENT.email}`}>
          <span>{CONTACT_CONTENT.ctaLabel}</span>
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
