import Arrow from "./Arrow";

export default function ContactSection() {
  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-stamp">
        OPEN
        <br />
        TO GOOD
        <br />
        IDEAS <span>✳</span>
      </div>
      <div className="section-kicker">
        <span>05</span> HAVE SOMETHING IN MIND?
      </div>
      <h2>
        Let’s make
        <br />
        something <em>useful.</em>
      </h2>
      <div className="contact-bottom">
        <div className="contact-links">
          <a className="contact-email" href="mailto:sandeep1916518@gmail.com">
            sandeep1916518@gmail.com <Arrow diagonal />
          </a>
          <a
            className="contact-phone"
            href="tel:+919067876459"
            aria-label="Call +91 9067876459"
          >
            +91 9067876459 <Arrow diagonal />
          </a>
        </div>
        <div className="contact-details">
          <span>RAJKOT, INDIA</span>
          <div className="freelance-offer">
            <span className="freelance-label">AVAILABLE FOR FREELANCE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
