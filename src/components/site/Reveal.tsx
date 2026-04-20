import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Adds .is-visible to elements with .reveal as they scroll into view.
 * Observes the document directly so it doesn't need to wrap children
 * (avoiding ref-forwarding warnings on page components).
 */
const Reveal = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    // Defer to next frame so newly-mounted route children are in the DOM.
    const raf = requestAnimationFrame(() => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.is-visible)")
        .forEach((el) => io.observe(el));
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [location.pathname]);

  return <>{children}</>;
};

export default Reveal;
