import Arrow from "./Arrow";
import Link from "next/link";

const skills = ["REACT", "NEXT.JS", "NODE", "MEDUSA", "MONGODB", "TYPESCRIPT"];

export default function AboutSection() {
  return (
    <section className="about-section section-wrap" id="about">
      <div className="section-kicker">
        <span>01</span> A LITTLE ABOUT ME
      </div>
      <div className="about-grid">
        <h2>
          Good work happens where <span>curiosity meets craft.</span>
        </h2>
        <div className="about-copy">
          <p>
            I’m a full stack developer with a soft spot for clean interfaces and
            hard problems. Over the past four years, I’ve helped teams ship
            websites, commerce experiences, and AI powered products that people
            can actually use.
          </p>
          <p>
            I enjoy the full journey: understanding what needs to be solved,
            shaping the experience, and making the technology behind it feel
            effortless.
          </p>
          <Link
            className="text-link link-accent"
            href="/about"
          >
            A little more about me <Arrow diagonal />
          </Link>
        </div>
      </div>
      <div className="stats-row">
        <div>
          <strong>
            4<span>+</span>
          </strong>
          <span>YEARS EXPERIENCE</span>
        </div>
        <div>
          <strong>
            10<span>+</span>
          </strong>
          <span>PROJECTS FEATURED</span>
        </div>
        <div>
          <strong>
            Full<span>·</span>
          </strong>
          <span>STACK THINKING</span>
        </div>
        <div className="stack-list">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
