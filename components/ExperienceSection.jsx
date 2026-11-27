import { experience } from "../data/experience";

export default function ExperienceSection() {
  return (
    <section className="experience-section section-wrap" id="experience">
      <div className="section-kicker"><span>04</span> THE JOURNEY SO FAR</div>
      <div className="experience-grid">
        <h2>Good things<br />take <em>teamwork.</em></h2>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.role}>
              <div className="timeline-date">{item.date}</div>
              <div><h3>{item.role}</h3><span className="timeline-company">{item.company}</span><p>{item.detail}</p></div>
            </article>
          ))}
          <article className="timeline-item education-item">
            <div className="timeline-date">2018 — 2021</div>
            <div><h3>B.Tech, Computer Engineering</h3><span className="timeline-company">RK University · Rajkot</span></div>
          </article>
        </div>
      </div>
    </section>
  );
}
