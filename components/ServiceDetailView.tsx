import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RevealWords from "@/components/RevealWords";
import ServiceIcon from "@/components/ServiceIcon";
import ServicePageEffects from "@/components/ServicePageEffects";
import { SERVICES_CONTENT, type ServiceItem } from "@/data/siteContent";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

export default function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const otherServices = SERVICES_CONTENT.items.filter(
    (item) => item.slug !== service.slug,
  );
  const topWords = service.headlineTop.split(" ").length;

  return (
    <>
      <div className="stucco-backdrop" aria-hidden="true" />
      <Navbar />
      <ServicePageEffects />
      <main className="service-page">
        {/* Service Hero */}
        <section className="service-hero">
          <div className="service-shell">
            <div className="service-top-bar service-anim-fade">
              <Link href="/#services" className="service-back-link">
                <span aria-hidden="true">←</span>
                <span>All services</span>
              </Link>
              <div className="service-eyebrow-pill">
                <span className="service-eyebrow-dot" aria-hidden="true" />
                <span>{service.heroEyebrow}</span>
              </div>
            </div>

            <div className="service-hero-grid">
              <div className="service-hero-copy">
                <div className="service-title-row service-anim-up service-anim-delay-1">
                  <span
                    className="service-card-icon service-hero-icon"
                    aria-hidden="true"
                  >
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="service-kicker">{service.title}</span>
                </div>

                <h1 className="service-hero-heading">
                  <RevealWords
                    text={service.headlineTop}
                    startIndex={1}
                    stepMs={55}
                  />{" "}
                  <span className="services-heading-accent">
                    <RevealWords
                      text={service.headlineAccent}
                      startIndex={1 + topWords}
                      stepMs={55}
                    />
                  </span>
                </h1>

                <p className="service-hero-overview service-anim-up service-anim-delay-2">
                  {service.overview}
                </p>

                <div className="service-hero-actions service-anim-up service-anim-delay-3">
                  <a className="btn btn-gold" href="#contact">
                    <span>Request a Free Quote</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <Link className="btn btn-outline" href="/#proj">
                    <span>View Recent Projects</span>
                  </Link>
                </div>

                <div className="service-highlights service-anim-up service-anim-delay-4">
                  {service.highlights.map((highlight) => (
                    <span key={highlight} className="service-highlight-pill">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="service-hero-card-wrap service-anim-card">
                <div className="liquid-glass-card service-hero-card">
                  <div className="service-hero-media">
                    <img src={service.image} alt={service.title} />
                  </div>
                  <div className="service-hero-card-meta">
                    <div>
                      <strong>{service.title}</strong>
                      <p>{service.description}</p>
                    </div>
                    <span className="service-area-badge">
                      Calgary &amp; Area
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities / Scope */}
        <section className="service-band">
          <div className="service-shell">
            <div className="service-section-head" data-reveal="">
              <span className="service-section-eyebrow">Scope &amp; Craft</span>
              <h2 className="t service-section-title">
                {service.featuresHeading}
              </h2>
            </div>

            <div className="service-features-grid">
              {service.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="service-reveal-slot"
                  data-reveal=""
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <article className="liquid-glass-card service-feature-card">
                    <span className="service-feature-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step-by-step Process */}
        <section className="service-band">
          <div className="service-shell">
            <div className="service-section-head" data-reveal="">
              <span className="service-section-eyebrow">Our Process</span>
              <h2 className="t service-section-title">
                {service.processHeading}
              </h2>
            </div>

            <div className="service-process-grid">
              {service.process.map((step, index) => (
                <div
                  key={step.step}
                  className="service-reveal-slot"
                  data-reveal=""
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <article className="liquid-glass-card service-process-card">
                    <div className="service-process-step">{step.step}</div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ideal Applications & System Notes */}
        <section className="service-band">
          <div className="service-shell">
            <div className="service-specs-grid">
              <div className="service-reveal-slot" data-reveal="">
                <div className="liquid-glass-card service-spec-card">
                  <span className="service-section-eyebrow">Best suited for</span>
                  <h3>Ideal applications</h3>
                  <ul className="service-spec-list">
                    {service.idealFor.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="service-reveal-slot"
                data-reveal=""
                style={{ transitionDelay: "90ms" }}
              >
                <div className="liquid-glass-card service-spec-card">
                  <span className="service-section-eyebrow">
                    Specifications &amp; Finish Notes
                  </span>
                  <h3>How we build it to last</h3>
                  <ul className="service-spec-list">
                    {service.systemNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="service-band service-band-related">
          <div className="service-shell">
            <div
              className="service-section-head service-related-head"
              data-reveal=""
            >
              <div>
                <span className="service-section-eyebrow">Explore More</span>
                <h2 className="t service-section-title">Other services</h2>
              </div>
              <Link href="/#services" className="service-back-link">
                <span>See all five</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="related-services-grid">
              {otherServices.map((item, index) => (
                <div
                  key={item.slug}
                  className="service-reveal-slot"
                  data-reveal=""
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <Link
                    href={item.href}
                    className="liquid-glass-card related-service-card"
                  >
                    <div className="related-service-thumb">
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                    <div className="related-service-copy">
                      <div className="related-service-top">
                        <span
                          className="service-card-icon related-service-icon"
                          aria-hidden="true"
                        >
                          <ServiceIcon name={item.icon} />
                        </span>
                        <h3>{item.title}</h3>
                      </div>
                      <p>{item.description}</p>
                    </div>
                    <span className="service-card-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pre-selected Quote Form */}
        <ContactSection defaultServiceType={service.title} />
        <Footer />
      </main>
    </>
  );
}
