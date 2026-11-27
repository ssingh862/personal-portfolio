import Arrow from "./Arrow";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Sandeep Singh home">
        <span className="brand-mark">S</span>
        <span>
          Sandeep Singh<span className="brand-dot">.</span>
        </span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/about">About</Link>
        <Link href="/work">Selected work</Link>
        <Link href="/experience">Experience</Link>
      </nav>
      <div
        className="header-availability"
        aria-label="Available for freelance work"
      >
        <span className="header-availability-dot" />
        <span className="header-availability-long">
          AVAILABLE FOR FREELANCE
        </span>
        <span className="header-availability-short">FREELANCE</span>
      </div>
      <Link className="header-contact" href="/contact">
        Let’s talk <Arrow diagonal />
      </Link>
    </header>
  );
}
