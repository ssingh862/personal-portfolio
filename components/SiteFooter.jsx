import SocialIcon from "./SocialIcon";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand" href="/"><span className="brand-mark">S</span><span>Sandeep Singh<span className="brand-dot">.</span></span></Link>
      <span>DESIGNED WITH INTENTION · © 2026</span>
      <div className="social-links">
        <a className="social-link" href="https://github.com/ssingh862" target="_blank" rel="noreferrer" aria-label="GitHub">
          <SocialIcon name="github" /><span>GITHUB</span>
        </a>
        <a className="social-link" href="https://www.linkedin.com/in/sandeep-singh-595946206/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <SocialIcon name="linkedin" /><span>LINKEDIN</span>
        </a>
      </div>
    </footer>
  );
}
