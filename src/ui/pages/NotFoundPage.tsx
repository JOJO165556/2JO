import { Link } from "react-router-dom";
import type { L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";

const copy: Record<"title" | "body" | "home" | "cv", L10n> = {
  title: { fr: "Page introuvable", en: "Page not found" },
  body: {
    fr: "La ressource demandée se dissout hors du routage.",
    en: "The requested resource is fading out of routing.",
  },
  home: { fr: "Retour à l'accueil", en: "Back to home" },
  cv: { fr: "Voir le CV", en: "View CV" },
};

/** Centered 404 route with a chromatic fading-streak display treatment. */
export function NotFoundPage() {
  const locale = usePortfolioStore((s) => s.locale);

  return (
    <main
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-16 text-center"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center">
        <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
          $ GET {typeof window !== "undefined" ? window.location.pathname : "/unknown"} HTTP/2
        </p>

        <div className="relative mt-6 mb-16 select-none">
          <h1
            className="fading-404 text-[clamp(4.5rem,18vw,7.5rem)]"
            data-text="404"
          >
            404
          </h1>
          <span className="fading-404-smear" aria-hidden="true" />
        </div>

        <p className="text-xl font-semibold tracking-tight sm:text-2xl">
          {copy.title[locale]}
        </p>
        <p
          className="mt-2 max-w-md text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-muted)" }}
        >
          {copy.body[locale]}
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
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] border px-6 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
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
