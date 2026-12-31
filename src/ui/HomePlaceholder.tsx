import { links, profile, type L10n } from "../content";
import { usePortfolioStore } from "../state/usePortfolioStore";

const constructionCopy: Record<
  "status" | "cv" | "toggle" | "subtitle",
  L10n
> = {
  status: {
    fr: "Site en construction",
    en: "Site under construction",
  },
  subtitle: {
    fr: "Le socle technique et la source de contenu FR/EN sont en place. La version HTML complète arrive à l'étape suivante.",
    en: "The technical foundation and FR/EN content source are live. The full HTML version arrives in the next step.",
  },
  cv: {
    fr: "Voir le CV (bientôt)",
    en: "View CV (coming soon)",
  },
  toggle: {
    fr: "EN",
    en: "FR",
  },
};

/** Temporary landing page verifying content wiring, typography, and tokens. */
export function HomePlaceholder() {
  const locale = usePortfolioStore((s) => s.locale);
  const toggleLocale = usePortfolioStore((s) => s.toggleLocale);

  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-center px-6 py-16">
      <div
        className="rounded-[var(--radius)] border p-8 sm:p-12"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow)",
        }}
      >
        <div className="mb-8 flex items-center justify-between gap-4">
          <span
            className="inline-flex items-center rounded-[var(--radius)] border px-3 py-1 font-mono text-xs"
            style={{
              borderColor: "var(--border)",
              color: "var(--accent)",
              backgroundColor: "var(--bg-elev)",
            }}
          >
            {constructionCopy.status[locale]}
          </span>

          <button
            type="button"
            onClick={toggleLocale}
            className="min-h-11 min-w-11 rounded-[var(--radius)] border px-4 font-mono text-sm transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface-2)",
              color: "var(--text)",
              transitionDuration: "var(--t-fast)",
            }}
            aria-label={locale === "fr" ? "Switch to English" : "Passer en français"}
          >
            {constructionCopy.toggle[locale]}
          </button>
        </div>

        <p className="mb-3 font-mono text-sm" style={{ color: "var(--accent)" }}>
          {profile.roleTitle[locale]}
        </p>

        <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight font-bold tracking-tight">
          {profile.fullName}
        </h1>

        <p className="mt-4 text-lg" style={{ color: "var(--text-muted)" }}>
          {profile.motto[locale]}
        </p>

        <p className="mt-6 max-w-2xl leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {constructionCopy.subtitle[locale]}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={links.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
              transitionDuration: "var(--t-fast)",
            }}
          >
            GitHub
          </a>
          <a
            href={links.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] border px-5 py-2.5 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface-2)",
              color: "var(--text)",
              transitionDuration: "var(--t-fast)",
            }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </main>
  );
}
