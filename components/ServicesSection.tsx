import Link from "next/link";
import ServiceIcon from "@/components/ServiceIcon";
import { SERVICES_CONTENT } from "@/data/siteContent";

export default function ServicesSection() {
  return (
    <section id="services" className="pad services-section">
      <div className="services-wrap">
        <div className="services-header" data-reveal="">
          <h2 className="t services-heading">
            {SERVICES_CONTENT.headingPrefix}{" "}
            <span className="services-heading-accent">
              {SERVICES_CONTENT.headingAccent}
            </span>
          </h2>
          <p className="services-sub">{SERVICES_CONTENT.subtitle}</p>
        </div>

        <div className="services-grid">
          {SERVICES_CONTENT.items.map((service, index) => (
            <div
              key={service.slug}
              className="service-card-slot"
              data-reveal=""
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <Link
                href={service.href}
                className="liquid-glass-card service-card"
              >
                <div className="service-card-media">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>

                <h3 className="service-card-title">{service.title}</h3>

                <div className="service-card-body">
                  <span className="service-card-icon" aria-hidden="true">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <p className="service-card-desc">{service.description}</p>
                </div>

                <div className="service-card-footer">
                  <span className="service-card-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
