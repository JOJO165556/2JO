import { useState } from "react";
import { links, profile, type L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { ChevronDownIcon, ExternalLinkIcon } from "../primitives/Icons";
import { MirrorLink } from "../primitives/MirrorButton";

const heroLabels: Record<
  "projectsCta" | "githubCta" | "adrTitle" | "adrHint" | "context" | "tradeoff",
  L10n
> = {
  projectsCta: { fr: "Voir les projets", en: "View projects" },
  githubCta: { fr: "GitHub", en: "GitHub" },
  adrTitle: { fr: "Carnet de décisions (ADR)", en: "Decision log (ADR)" },
  adrHint: { fr: "Déplier une note", en: "Expand a note" },
  context: { fr: "Problème", en: "Context" },
  tradeoff: { fr: "Compromis retenu", en: "Trade-off" },
};

/** Opening hero section paired with an expandable ADR notebook grounded in real projects. */
export function HeroSection() {
  const locale = usePortfolioStore((s) => s.locale);
  const [openId, setOpenId] = useState<string>(profile.heroAdrs[0]?.id ?? "");

  return (
    <section
      id="intro"
      className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16"
    >
      <div className="min-w-0 lg:col-span-7">
        <p className="mb-3 font-mono text-[0.8125rem] sm:mb-4 sm:text-sm" style={{ color: "var(--accent)" }}>
          {profile.roleTitle[locale]}
        </p>

        <h1 className="text-[clamp(2.15rem,5.4vw,4.25rem)] leading-[1.06] font-bold tracking-tight">
          {profile.fullName}
        </h1>

        <p
          className="mt-4 text-[clamp(1.1rem,2vw,1.4rem)] font-medium sm:mt-5"
          style={{ color: "var(--text)" }}
        >
          {profile.motto[locale]}
        </p>

        <p
          className="mt-4 max-w-xl whitespace-pre-line text-[0.9375rem] leading-relaxed sm:mt-5 sm:text-base"
          style={{ color: "var(--text-muted)" }}
        >
          {profile.tagline[locale]}
        </p>

        <p className="mt-3 font-mono text-[0.8125rem] leading-relaxed sm:mt-4" style={{ color: "var(--text-muted)" }}>
          {profile.availability[locale]}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
          <a
            href="#projets"
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
              transitionDuration: "var(--t-fast)",
            }}
          >
            {heroLabels.projectsCta[locale]}
          </a>

          <MirrorLink href={links.githubUrl} external>
            {heroLabels.githubCta[locale]}
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </MirrorLink>
        </div>
      </div>

      <aside className="min-w-0 lg:col-span-5" aria-label={heroLabels.adrTitle[locale]}>
        <div
          className="rounded-[var(--radius)] border p-4 sm:p-6"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow)",
          }}
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h2
              className="font-mono text-xs tracking-widest uppercase"
              style={{ color: "var(--text)" }}
            >
              {heroLabels.adrTitle[locale]}
            </h2>
            <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
              {heroLabels.adrHint[locale]}
            </span>
          </div>

          <div className="space-y-3">
            {profile.heroAdrs.map((adr) => {
              const isOpen = openId === adr.id;
              const panelId = `${adr.id}-panel`;
              return (
                <div
                  key={adr.id}
                  className="overflow-hidden rounded-[var(--radius)] border transition-colors"
                  style={{
                    backgroundColor: isOpen ? "var(--surface-2)" : "var(--bg-elev)",
                    borderColor: isOpen ? "var(--accent)" : "var(--border)",
                    transitionDuration: "var(--t-fast)",
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : adr.id)}
                    className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                      <span
                        className="shrink-0 font-mono text-xs"
                        style={{ color: isOpen ? "var(--accent)" : "var(--text-muted)" }}
                      >
                        {adr.code}
                      </span>
                      <span
                        className="min-w-0 text-sm leading-snug font-medium"
                        style={{ color: isOpen ? "var(--text)" : "var(--text-muted)" }}
                      >
                        {adr.title[locale]}
                      </span>
                    </span>
                    <ChevronDownIcon
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isOpen ? (
                    <div
                      id={panelId}
                      className="space-y-3 border-t px-4 pt-3 pb-4 text-sm leading-relaxed"
                      style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      <p>
                        <span
                          className="mr-1.5 font-mono text-xs uppercase"
                          style={{ color: "var(--text)" }}
                        >
                          {heroLabels.context[locale]} :
                        </span>
                        {adr.context[locale]}
                      </p>
                      <p>
                        <span
                          className="mr-1.5 font-mono text-xs uppercase"
                          style={{ color: "var(--text)" }}
                        >
                          {heroLabels.tradeoff[locale]} :
                        </span>
                        {adr.tradeoff[locale]}
                      </p>
                      <a
                        href={`#project-${adr.projectId}`}
                        className="inline-flex min-h-11 items-center font-mono text-xs underline-offset-4 hover:underline"
                        style={{ color: "var(--accent)" }}
                      >
                        {adr.projectLabel[locale]}
                      </a>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </section>
  );
}
