import { useState } from "react";
import type { L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { CloseIcon, MenuIcon } from "../primitives/Icons";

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
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "rgb(17 17 16 / 0.88)",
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
          className="border-t px-4 py-3 md:hidden"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elev)" }}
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
    </header>
  );
}
