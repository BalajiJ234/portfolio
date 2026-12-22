import { useEffect, useState, useSyncExternalStore } from "react";
import { Activity, ArrowRight, Bot, Download, SearchCode } from "lucide-react";
import { HERO, SITE } from "../data/content";
import { GitHubIcon, Icon, LinkedInIcon } from "./Icons";

const CHIP_ICONS = { Activity, SearchCode, Bot };

// Current theme from <html data-theme>, which the inline script in index.html
// sets before first paint and the Nav toggle changes. Re-renders on change.
function subscribeTheme(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function useTheme() {
  return useSyncExternalStore(subscribeTheme, () =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
}

// Show the resume button only if public/resume.pdf really exists
function useResumeAvailable(href) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(href, { method: "HEAD", cache: "no-cache" })
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        if (!cancelled && res.status === 200 && type.includes("application/pdf")) {
          setAvailable(true);
        }
      })
      .catch(() => {
        // offline or blocked – keep the button hidden
      });
    return () => {
      cancelled = true;
    };
  }, [href]);

  return available;
}

// Re-enable when uptime monitoring is live (not used yet: it would claim
// monitoring that does not exist).
export function StatusBadge() {
  return (
    <p className="status">
      <span className="status-dot" aria-hidden="true"></span>
      All systems operational
    </p>
  );
}

// Role + location pill (accent dot, no pulse: not an availability status)
function RoleBadge() {
  return (
    <p className="status hero-in" style={{ "--i": 0 }}>
      <span className="status-dot status-dot--accent" aria-hidden="true"></span>
      {HERO.badge}
    </p>
  );
}

// Decorative terminal-style card: facts from content.js only
function TerminalCard() {
  const { title, lines } = HERO.terminal;
  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span className="terminal-dots">
          <span></span>
          <span></span>
          <span></span>
        </span>
        <span className="terminal-title">{title}</span>
      </div>
      <dl className="terminal-body">
        {lines.map(([key, value], i) => {
          const isLast = i === lines.length - 1;
          // keep the cursor glued to the last word so it never wraps alone
          const cut = value.lastIndexOf(" ") + 1;
          return (
            <div key={key} className="terminal-line" style={{ "--l": i }}>
              <dt>{key}:</dt>
              <dd>
                {isLast ? (
                  <>
                    {value.slice(0, cut)}
                    <span className="nowrap">
                      {value.slice(cut)}
                      <span className="cursor"></span>
                    </span>
                  </>
                ) : (
                  value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function Hero() {
  const resumeAvailable = useResumeAvailable(SITE.resume.href);
  const theme = useTheme();

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-main">
          <RoleBadge />

          {/* Photo beside the name (above it below 1100px), one file per
              theme. In the hero, so not lazy-loaded; width/height reserve
              its space (no layout shift). */}
          <div className="hero-name hero-in" style={{ "--i": 1 }}>
            <img
              src={SITE.photo[theme]}
              alt={SITE.name}
              width="80"
              height="80"
              decoding="async"
              className="hero-photo"
            />
            <h1 id="hero-name">{SITE.name}</h1>
          </div>
          <p className="hero-title hero-in" style={{ "--i": 2 }}>
            {SITE.title}
          </p>
          <p className="hero-lede hero-in" style={{ "--i": 3 }}>
            {SITE.lede}
          </p>

          <ul className="chips hero-in" style={{ "--i": 4 }} aria-label="Highlights">
            {HERO.chips.map((chip) => (
              <li key={chip.text} className="chip">
                <Icon as={CHIP_ICONS[chip.icon]} size={16} />
                {chip.text}
              </li>
            ))}
          </ul>

          <div className="hero-actions hero-in" style={{ "--i": 5 }}>
            <a href="/projects" className="btn btn-primary btn-arrow">
              View my work
              <Icon as={ArrowRight} />
            </a>
            {resumeAvailable && (
              <a
                href={SITE.resume.href}
                download={SITE.resume.downloadName}
                target="_blank"
                rel="noopener"
                className="btn"
              >
                <Icon as={Download} />
                Download resume
              </a>
            )}
            <a
              href={SITE.linkedin}
              className="icon-btn"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon />
            </a>
            <a
              href={SITE.github}
              className="icon-btn"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon />
            </a>
          </div>
        </div>

        <TerminalCard />
      </div>
    </section>
  );
}

export default Hero;
