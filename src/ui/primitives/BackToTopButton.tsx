import { useEffect, useState } from "react";
import { useReducedMotion } from "../../perf/useReducedMotion";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { ArrowUpIcon } from "./Icons";

/** Discreet floating scroll-to-top button appearing after leaving the Hero. */
export function BackToTopButton() {
  const locale = usePortfolioStore((s) => s.locale);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? "auto" : "smooth",
        })
      }
      aria-label={locale === "fr" ? "Retour en haut" : "Back to top"}
      title={locale === "fr" ? "Retour en haut" : "Back to top"}
      className="fixed right-4 bottom-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
      style={{
        borderColor: "rgb(217 154 78 / 0.45)",
        backgroundColor: "var(--nav-bg)",
        color: "var(--accent)",
        boxShadow: "var(--shadow)",
      }}
    >
      <ArrowUpIcon className="h-4 w-4" />
    </button>
  );
}
