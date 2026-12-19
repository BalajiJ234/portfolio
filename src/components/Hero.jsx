import { DownloadIcon, LinkedInIcon, PinIcon } from "./Icons";

const LINKEDIN = "https://www.linkedin.com/in/balaji-janarthanan";

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="container">
        <p className="status">
          <span className="status-dot" aria-hidden="true"></span>
          All systems operational
        </p>

        <h1 id="hero-name">Balaji Janarthanan</h1>

        <p className="hero-title">
          Application Support Engineer | Production Support L2/L3 | Monitoring
          &amp; Automation
        </p>

        <p className="hero-lede">
          I keep production systems stable, find root causes fast, and automate
          the manual work. Now growing into DevOps and SRE.
        </p>

        <p className="hero-location">
          <PinIcon />
          Abu Dhabi, UAE
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View my work
          </a>
          <a href="/resume.pdf" className="btn">
            <DownloadIcon />
            Download resume
          </a>
          <a
            href={LINKEDIN}
            className="icon-btn"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
