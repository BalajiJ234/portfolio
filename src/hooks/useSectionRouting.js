import { useEffect } from "react";
import { NAV_LINKS } from "../data/content";

// Clean section URLs on a one-page site: /experience instead of /#experience.
// No router: History API + scrollIntoView. The server must serve index.html
// for these paths (Vite does this in dev; on GitHub Pages the deploy workflow copies index.html
// to 404.html).

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function sectionFromPath(pathname) {
  const id = pathname.replace(/^\/+|\/+$/g, "");
  return SECTION_IDS.includes(id) ? id : null;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id, smooth = true) {
  if (!id || id === "top") {
    window.scrollTo({ top: 0, behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  // scroll-padding-top in CSS keeps the section clear of the sticky nav
  el.scrollIntoView({ behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto" });
}

export function useSectionRouting() {
  useEffect(() => {
    // 1. On first load: /experience → scroll there. Old /#experience → convert.
    const legacy = window.location.hash.slice(1);
    if (SECTION_IDS.includes(legacy)) {
      history.replaceState(null, "", `/${legacy}`);
    }
    const initial = sectionFromPath(window.location.pathname);
    if (initial) {
      requestAnimationFrame(() => scrollToSection(initial, false));
    }

    // 2. Same-page link clicks: intercept /about, /experience, ... and "/"
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab etc.
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      let id;
      if (url.hash) {
        // old-style /#about links → section; any other #anchor (e.g. the
        // "Skip to content" link) is left to the browser
        const hashId = url.hash.slice(1);
        if (!SECTION_IDS.includes(hashId)) return;
        id = hashId;
      } else {
        id = url.pathname === "/" ? "top" : sectionFromPath(url.pathname);
      }
      if (!id) return;

      e.preventDefault();
      const path = id === "top" ? "/" : `/${id}`;
      if (window.location.pathname !== path || window.location.hash) {
        history.pushState(null, "", path);
      }
      scrollToSection(id);
    }

    // 3. Back / Forward buttons
    function onPopState() {
      scrollToSection(sectionFromPath(window.location.pathname) || "top");
    }

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);
}
