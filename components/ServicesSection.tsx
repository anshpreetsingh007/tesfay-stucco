import { SERVICES_CONTENT, type ServiceIconName } from "@/data/siteContent";

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      );
    case "wrench":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case "palette":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r=".75" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".75" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".75" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".75" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
      );
    case "crown":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
          <path d="M5 21h14" />
        </svg>
      );
  }
}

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
              key={service.title}
              className="service-card-slot"
              data-reveal=""
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <a href={service.href} className="liquid-glass-card service-card">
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
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
