import { useEffect } from "react";
import "./App.css";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Pipeline from "./components/Pipeline";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";
import { FEATURES, SITE } from "./data/content";
import { useSectionRouting } from "./hooks/useSectionRouting";
import { useCardGlow } from "./hooks/useCardGlow";

// Fade/slide sections in as they scroll into view
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useReveal();
  useSectionRouting();
  useCardGlow();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        {FEATURES.showPipeline && <Pipeline />}
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} {SITE.name} · Built with React + Vite
        </div>
      </footer>
      <BackToTop />
    </>
  );
}

export default App;
