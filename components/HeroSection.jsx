import Arrow from "./Arrow";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS{" "}
          <span className="eyebrow-line" />
        </div>
        <h1>
          Building digital
          <br />
          things that <em>matter.</em>
        </h1>
        <p className="hero-intro">
          I’m Sandeep, a full stack developer turning complex ideas into clear,
          useful web experiences.
        </p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/work">
            Explore my work <Arrow diagonal />
          </Link>
          <a
            className="text-link"
            href="/SandeepSingh.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View résumé <Arrow />
          </a>
        </div>
        <div className="hero-meta">
          <span>BASED IN RAJKOT, INDIA</span>
          <span className="meta-rule" />
          <span>4+ YEARS BUILDING FOR THE WEB</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="photo-frame">
          <img src="/sandeep.png" alt="Sandeep Singh" />
        </div>
        <div className="portrait-note">
          <span className="note-star">✳</span>
          <span>
            Thoughtful code.
            <br />
            Useful outcomes.
          </span>
        </div>
        <div className="vertical-label">
          DEVELOPER · BUILDER · PROBLEM SOLVER
        </div>
        <div className="hero-index">
          01 <span>/ 04</span>
        </div>
      </div>
      <Link className="scroll-cue" href="/about">
        <span className="scroll-line" /> SCROLL TO DISCOVER
      </Link>
    </section>
  );
}
