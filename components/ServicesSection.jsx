import Arrow from "./Arrow";
import { services } from "../data/services";

export default function ServicesSection() {
  return (
    <section className="services-section section-wrap">
      <div className="section-top services-top">
        <div><div className="section-kicker"><span>03</span> WHAT I DO</div><h2>From first sketch<br />to <em>final build.</em></h2></div>
        <p>One thoughtful partner across the details, the code, and the launch.</p>
      </div>
      <div className="services-list">
        {services.map((service) => (
          <article className="service-row" key={service.number}>
            <span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.description}</p><Arrow diagonal />
          </article>
        ))}
      </div>
    </section>
  );
}
