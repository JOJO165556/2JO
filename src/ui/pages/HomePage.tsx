import { lazy, Suspense, useEffect } from "react";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { useReducedMotion } from "../../perf/useReducedMotion";
import { IntroGlitch } from "../intro/IntroGlitch";
import { Navbar } from "../layout/Navbar";
import { BackToTopButton } from "../primitives/BackToTopButton";
import { ConduitBridge } from "../primitives/ConduitBridge";
import { ContactSection } from "../sections/ContactSection";
import { CredentialsSection } from "../sections/CredentialsSection";
import { HeroSection } from "../sections/HeroSection";
import { ProfileSection } from "../sections/ProfileSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { StackSection } from "../sections/StackSection";

const SceneRoot = lazy(() => import("../../world/SceneRoot"));

const observedIds = ["intro", "profil", "projets", "stack", "certifications", "contact"];

/** Full 2D HTML portfolio framed inside diegetic IT containers linked by brass data conduits. */
export function HomePage() {
  const locale = usePortfolioStore((s) => s.locale);
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const hashId = window.location.hash.replace(/^#/, "");
    if (!hashId) {
      window.scrollTo(0, 0);
      return;
    }

    const target = document.getElementById(hashId);
    if (!target) return;

    window.requestAnimationFrame(() => {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72);
      window.scrollTo({
        top,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    });
  }, [reducedMotion]);

  useEffect(() => {
    let rafId: number | null = null;
    let lastActive = "";

    const updateActiveSection = () => {
      rafId = null;
      const sections = observedIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (sections.length === 0) return;

      const anchorY = window.innerHeight * 0.32;
      let nextId = "intro";

      // At the bottom of the page, always highlight Contact
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        nextId = "contact";
      } else {
        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= anchorY) {
            nextId = section.id;
          }
        }
      }

      if (nextId !== lastActive) {
        lastActive = nextId;
        setActiveSection(nextId);
        const nextHash = nextId === "intro" ? window.location.pathname : `#${nextId}`;
        if (window.location.hash !== (nextId === "intro" ? "" : `#${nextId}`)) {
          window.history.replaceState(null, "", nextHash);
        }
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [setActiveSection]);

  return (
    <div
      className="relative min-h-dvh"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      <a href="#main-content" className="skip-link">
        {locale === "fr" ? "Aller au contenu principal" : "Skip to main content"}
      </a>

      <Suspense fallback={null}>
        <SceneRoot />
      </Suspense>

      <IntroGlitch />

      <div className="page-fade-in relative z-10">
        <Navbar />

        <main id="main-content" className="pb-6">
          <HeroSection />
          <ConduitBridge label={locale === "fr" ? "flux architecture" : "architecture stream"} />
          <ProfileSection />
          <ConduitBridge label={locale === "fr" ? "flux cloud" : "cloud stream"} />
          <ProjectsSection />
          <ConduitBridge label={locale === "fr" ? "flux usine" : "factory stream"} />
          <StackSection />
          <ConduitBridge label={locale === "fr" ? "flux coffre" : "vault stream"} />
          <CredentialsSection />
          <ConduitBridge label={locale === "fr" ? "flux sortie" : "outbound stream"} />
          <ContactSection />
        </main>

        <BackToTopButton />
      </div>
    </div>
  );
}
