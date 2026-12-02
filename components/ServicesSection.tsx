import { SERVICES_CONTENT } from "@/data/siteContent";

export default function ServicesSection() {
  return (
    <section id="services" className="pad">
      <h2 className="t" data-reveal="">
        {SERVICES_CONTENT.heading}
      </h2>
      <div className="g">
        {SERVICES_CONTENT.items.map((service, index) => (
          <div
            key={service.title}
            data-reveal=""
            style={{ transitionDelay: `${index * 70}ms` }}
          >
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
