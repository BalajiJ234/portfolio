import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "../data/content";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Icon } from "./Icons";

// Highlight the nav link for the section in the middle of the screen
function useActiveSection(ids) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    const hero = document.getElementById("top");
    const heroObserver = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActive(""),
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    if (hero) heroObserver.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, [ids]);

  return active;
}

// Thin bar under the header showing how far down the page you are
function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return progress;
}

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  const active = useActiveSection(SECTION_IDS);
  const progress = useScrollProgress();

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    // browser UI colour (mobile address bar) follows the theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "light" ? "#f8fafc" : "#0b0f14");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage blocked (private mode etc.) – theme still works for this visit
    }
    setTheme(next);
  }

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isDark = theme === "dark";

  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Main">
        <a href="/" className="brand" aria-label={`${SITE.name}, back to top`}>
          {SITE.logo.main}
          <span>{SITE.logo.accent}</span>
        </a>

        <div className="nav-right">
          <ul id="nav-links" className={`nav-links${open ? " is-open" : ""}`}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`/${link.id}`}
                  className={active === link.id ? "is-active" : undefined}
                  aria-current={active === link.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            <Icon as={isDark ? Sun : Moon} />
          </button>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon as={open ? X : Menu} />
          </button>
        </div>
      </nav>
      <div
        className="scroll-progress"
        style={{ "--progress": progress }}
        aria-hidden="true"
      ></div>
    </header>
  );
}

export default Nav;
