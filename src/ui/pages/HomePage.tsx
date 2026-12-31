import { useEffect } from "react";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { Navbar } from "../layout/Navbar";
import { ContactSection } from "../sections/ContactSection";
import { CredentialsSection } from "../sections/CredentialsSection";
import { HeroSection } from "../sections/HeroSection";
import { ProfileSection } from "../sections/ProfileSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { StackSection } from "../sections/StackSection";

const observedIds = ["intro", "profil", "projets", "stack", "certifications", "contact"];

/** Full 2D HTML portfolio readable with zero WebGL dependency. */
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
    <div className="min-h-dvh" style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>
      <a href="#main-content" className="skip-link">
        {locale === "fr" ? "Aller au contenu principal" : "Skip to main content"}
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ProfileSection />
        <ProjectsSection />
        <StackSection />
        <CredentialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
