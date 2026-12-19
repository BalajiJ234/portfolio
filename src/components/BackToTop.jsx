import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Icon } from "./Icons";
import { scrollToSection } from "../hooks/useSectionRouting";

// Shows a small button once the hero has scrolled out of view
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  function goTop() {
    scrollToSection("top");
    // back at the top: reset the URL from /section to /
    if (window.location.pathname !== "/" || window.location.hash) {
      history.pushState(null, "", "/");
    }
  }

  if (!visible) return null;

  return (
    <button
      type="button"
      className="icon-btn to-top"
      onClick={goTop}
      aria-label="Back to top"
    >
      <Icon as={ArrowUp} />
    </button>
  );
}

export default BackToTop;
