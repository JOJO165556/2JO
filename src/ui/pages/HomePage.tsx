import { lazy, Suspense, useEffect } from "react";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { IntroGlitch } from "../intro/IntroGlitch";
import { Navbar } from "../layout/Navbar";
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

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top) {
          setActiveSection(top.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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

      <div className="relative z-10">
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
      </div>
    </div>
  );
}
