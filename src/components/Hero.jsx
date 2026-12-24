import { useEffect, useState, useSyncExternalStore } from "react";
import { Activity, ArrowRight, Bot, Download, Wrench } from "lucide-react";
import { HERO, SITE } from "../data/content";
import { GitHubIcon, Icon, LinkedInIcon } from "./Icons";

const CHIP_ICONS = { Activity, Bot, Wrench };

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

// True when the media query matches (updates if it changes)
function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// Hero photo as a coin: photo on the front, initials on the back.
// Mouse: hover turns it (CSS only, decorative). Touch screens have no hover,
// so there it is a button and a tap turns it.
function PhotoCoin() {
  const touch = !useMediaQuery("(hover: hover)");
  const [turned, setTurned] = useState(false);

  const faces = (
    <span className="hero-coin">
      <span className="hero-photo hero-coin-face">
        <img src={SITE.photo} alt={SITE.name} width="80" height="80" decoding="async" />
      </span>
      <span className="hero-coin-face hero-coin-back" aria-hidden="true">
        <span>{HERO.initials}</span>
      </span>
    </span>
  );

  if (!touch) return <span className="hero-photo-btn">{faces}</span>;

  return (
    <button
      type="button"
      className={`hero-photo-btn${turned ? " is-coin" : ""}`}
      aria-label="Flip photo"
      aria-pressed={turned}
      onClick={() => setTurned(!turned)}
    >
      {faces}
    </button>
  );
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

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-main">
          <RoleBadge />

          {/* Photo beside the name (above it below 1100px). In the hero, so
              not lazy-loaded; width/height reserve its space (no layout
              shift). The circle colour behind it is set per theme in CSS. */}
          <div className="hero-name hero-in" style={{ "--i": 1 }}>
            {/* photo coin: hover (mouse) or tap (touch) shows the initials */}
            <PhotoCoin />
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
