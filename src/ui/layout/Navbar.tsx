import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { L10n } from "../../content";
import { useReducedMotion } from "../../perf/useReducedMotion";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "../primitives/Icons";

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function spawnPhotonWave(x: number, y: number, radius: number) {
  const wave = document.createElement("span");
  wave.className = "theme-photon-wave";
  const diameter = radius * 2;
  wave.style.left = `${x}px`;
  wave.style.top = `${y}px`;
  wave.style.width = `${diameter}px`;
  wave.style.height = `${diameter}px`;
  document.body.appendChild(wave);
  window.setTimeout(() => wave.remove(), 820);
}

interface NavItem {
  id: string;
  label: L10n;
}

const navItems: NavItem[] = [
  { id: "profil", label: { fr: "Profil", en: "Profile" } },
  { id: "projets", label: { fr: "Projets", en: "Projects" } },
  { id: "stack", label: { fr: "Stack", en: "Stack" } },
  { id: "certifications", label: { fr: "Certifications", en: "Certifications" } },
  { id: "contact", label: { fr: "Contact", en: "Contact" } },
];

/** Persistent navigation header with language switch and responsive mobile menu. */
export function Navbar() {
  const locale = usePortfolioStore((s) => s.locale);
  const toggleLocale = usePortfolioStore((s) => s.toggleLocale);
  const theme = usePortfolioStore((s) => s.theme);
  const toggleTheme = usePortfolioStore((s) => s.toggleTheme);
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection);
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const themeAnimatingRef = useRef(false);

  useEffect(() => {
    let rafId: number | null = null;
    const updateProgress = () => {
      rafId = null;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(pct);
    };
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleThemeToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    if (reducedMotion) {
      document.documentElement.dataset.theme = nextTheme;
      toggleTheme();
      return;
    }

    if (themeAnimatingRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const doc = document as ViewTransitionDocument;

    if (typeof doc.startViewTransition !== "function") {
      themeAnimatingRef.current = true;
      document.documentElement.classList.add("theme-transitioning");
      document.documentElement.dataset.theme = nextTheme;
      toggleTheme();
      spawnPhotonWave(x, y, endRadius);
      window.setTimeout(() => {
        document.documentElement.classList.remove("theme-transitioning");
        themeAnimatingRef.current = false;
      }, 650);
      return;
    }

    themeAnimatingRef.current = true;
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        document.documentElement.dataset.theme = nextTheme;
        toggleTheme();
      });
    });

    transition.ready
      .then(() => {
        spawnPhotonWave(x, y, endRadius);
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 780,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Ignore aborted transition errors
      });

    transition.finished.finally(() => {
      themeAnimatingRef.current = false;
    });
  };

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    window.history.replaceState(null, "", `#${id}`);

    // Scroll after closing the menu using the fixed 64px header bar height + breathing room
    window.requestAnimationFrame(() => {
      const headerOffset = 72;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
      window.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    });
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#intro"
          onClick={(event) => handleLinkClick(event, "intro")}
          className="inline-flex min-h-11 items-center gap-2 font-mono text-sm font-medium tracking-tight"
          style={{ color: "var(--text)" }}
        >
          <span
            className="rounded-[6px] border px-1.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase"
            style={{
              borderColor: "rgb(217 154 78 / 0.45)",
              backgroundColor: "rgb(217 154 78 / 0.12)",
              color: "var(--accent)",
            }}
          >
            GET
          </span>
          <span>
            <span style={{ color: "var(--accent)" }}>jojo</span>
            <span style={{ color: "var(--text-muted)" }}>/portfolio</span>
          </span>
        </a>

        <nav aria-label={locale === "fr" ? "Navigation principale" : "Main navigation"} className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleLinkClick(event, item.id)}
                className="inline-flex min-h-11 items-center rounded-[var(--radius)] px-3.5 text-sm transition-colors"
                style={{
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                  backgroundColor: isActive ? "var(--surface)" : "transparent",
                  transitionDuration: "var(--t-fast)",
                }}
              >
                {item.label[locale]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleThemeToggle}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius)] border transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              transitionDuration: "var(--t-fast)",
            }}
            aria-label={
              theme === "dark"
                ? locale === "fr"
                  ? "Activer le thème clair"
                  : "Switch to light theme"
                : locale === "fr"
                  ? "Activer le thème sombre"
                  : "Switch to dark theme"
            }
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius)] border px-3 font-mono text-xs uppercase transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              transitionDuration: "var(--t-fast)",
            }}
            aria-label={locale === "fr" ? "Switch language to English" : "Passer la langue en français"}
          >
            {locale === "fr" ? "EN" : "FR"}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius)] border md:hidden"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? locale === "fr"
                  ? "Fermer le menu"
                  : "Close menu"
                : locale === "fr"
                  ? "Ouvrir le menu"
                  : "Open menu"
            }
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label={locale === "fr" ? "Menu mobile" : "Mobile menu"}
          className="absolute right-0 left-0 top-full border-b px-4 py-3 shadow-lg backdrop-blur-md md:hidden"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--nav-bg)",
          }}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleLinkClick(event, item.id)}
                    className="flex min-h-11 items-center rounded-[var(--radius)] px-3 text-sm"
                    style={{
                      color: isActive ? "var(--accent)" : "var(--text)",
                      backgroundColor: isActive ? "var(--surface)" : "transparent",
                    }}
                  >
                    {item.label[locale]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}

      <div
        className="pointer-events-none h-[2px] w-full origin-left"
        style={{
          backgroundColor: "var(--accent)",
          transform: `scaleX(${scrollProgress})`,
          opacity: scrollProgress > 0.01 ? 0.9 : 0,
        }}
        aria-hidden="true"
      />
    </header>
  );
}
