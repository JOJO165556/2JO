import { Link } from "react-router-dom";
import type { L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";

const copy: Record<"badge" | "title" | "body" | "hint" | "home" | "cv", L10n> = {
  badge: { fr: "CTF 3/3 résolu", en: "CTF 3/3 solved" },
  title: { fr: "Accès lecteur validé", en: "Reader access granted" },
  body: {
    fr: "Console DevTools, robots.txt, puis /whoami : tu fais partie de ceux qui lisent vraiment sous le capot.",
    en: "DevTools console, robots.txt, then /whoami: you actually look under the hood.",
  },
  hint: {
    fr: "Petit bonus : essaie de taper « sudo » n'importe où sur le site.",
    en: "Bonus hint: try typing \"sudo\" anywhere on the site.",
  },
  home: { fr: "Retour à l'accueil", en: "Back to home" },
  cv: { fr: "Voir le CV", en: "View CV" },
};

/** Hidden /whoami route completing the 3-step DevTools -> robots.txt -> /whoami mini-CTF. */
export function WhoamiPage() {
  const locale = usePortfolioStore((s) => s.locale);

  return (
    <main
      className="flex min-h-dvh items-center justify-center px-4 py-16 text-center"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      <div
        className="w-full max-w-lg rounded-[var(--radius)] border p-6 sm:p-10"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--accent)",
          boxShadow: "var(--shadow)",
        }}
      >
        <p className="font-mono text-xs tracking-widest uppercase" style={{ color: "var(--accent)" }}>
          {copy.badge[locale]}
        </p>

        <h1 className="mt-4 font-mono text-2xl font-bold tracking-tight sm:text-3xl">
          $ whoami
        </h1>

        <p
          className="mt-4 inline-block rounded-[8px] border px-4 py-2 font-mono text-xs font-semibold sm:text-sm"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface-2)",
            color: "var(--ok)",
          }}
        >
          FLAG&#123;comprendre_tester_concevoir&#125;
        </p>

        <p className="mt-5 text-lg font-semibold">{copy.title[locale]}</p>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {copy.body[locale]}
        </p>
        <p className="mt-3 font-mono text-xs" style={{ color: "var(--text-muted)" }}>
          {copy.hint[locale]}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] px-6 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
          >
            {copy.home[locale]}
          </Link>
          <Link
            to={`/cv?lang=${locale}`}
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] border px-6 text-sm font-medium"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface-2)",
              color: "var(--text)",
            }}
          >
            {copy.cv[locale]}
          </Link>
        </div>
      </div>
    </main>
  );
}
