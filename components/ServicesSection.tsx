import { SERVICES_CONTENT } from "@/data/siteContent";

export default function ServicesSection() {
  return (
    <section id="services" className="pad">
      <h2 className="t">{SERVICES_CONTENT.heading}</h2>
      <div className="g">
        {SERVICES_CONTENT.items.map((service) => (
          <div key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
