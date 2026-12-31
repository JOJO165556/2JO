import { useEffect, useState } from "react";
import { projects, stackByKey, type L10n, type Project, type StackKey } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import {
  ChevronDownIcon,
  CloseIcon,
  ExternalLinkIcon,
  LockIcon,
  OfflineIcon,
  UnlockIcon,
} from "../primitives/Icons";
import { SectionHeading } from "../primitives/SectionHeading";

const labels: Record<
  | "title"
  | "subtitle"
  | "objective"
  | "contribution"
  | "decisions"
  | "offline"
  | "repo"
  | "live"
  | "details"
  | "close"
  | "showAll"
  | "showLess"
  | "privateRepo"
  | "publicRepo",
  L10n
> = {
  title: { fr: "Projets", en: "Projects" },
  subtitle: {
    fr: "Sélection des projets mis en avant. Cliquez sur une fiche pour voir l'objectif, ma contribution et les décisions techniques.",
    en: "Featured projects first. Click any card to inspect the objective, my contribution, and technical decisions.",
  },
  objective: { fr: "Objectif", en: "Objective" },
  contribution: { fr: "Contribution", en: "Contribution" },
  decisions: { fr: "Décisions techniques", en: "Technical decisions" },
  offline: { fr: "Démo hors ligne, captures", en: "Offline demo, screenshots" },
  repo: { fr: "Code source", en: "Source code" },
  live: { fr: "Voir le site", en: "Live site" },
  details: { fr: "Voir les détails", en: "View details" },
  close: { fr: "Fermer", en: "Close" },
  showAll: { fr: "Voir tous les projets", en: "Show all projects" },
  showLess: { fr: "Afficher la sélection", en: "Show featured only" },
  privateRepo: { fr: "Code privé", en: "Private code" },
  publicRepo: { fr: "Code public", en: "Public code" },
};

const featuredOrder = [
  "deedbook",
  "distrib-plus",
  "cryptotracker-lab",
  "speedup-lab",
  "cir",
  "church-platform",
];

/** Projects section showing featured cards first with an accessible detail modal on click. */
export function ProjectsSection() {
  const locale = usePortfolioStore((s) => s.locale);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project<StackKey> | null>(null);

  const featured = featuredOrder
    .map((id) => projects.find((project) => project.id === id))
    .filter((item): item is Project<StackKey> => item !== undefined);

  const others = projects.filter((project) => !featuredOrder.includes(project.id));
  const visible = showAll ? [...featured, ...others] : featured;

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="projets" className="border-t py-14 sm:py-20 lg:py-24" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          title={labels.title[locale]}
          subtitle={labels.subtitle[locale]}
        />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="flex h-full flex-col rounded-[var(--radius)] border p-5 transition-colors sm:p-6"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                transitionDuration: "var(--t-fast)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight">
                    {project.title[locale]}
                  </h3>
                  <p className="mt-1 font-mono text-[0.8125rem]" style={{ color: "var(--accent)" }}>
                    {project.role[locale]}
                  </p>
                </div>

                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text-muted)",
                  }}
                  title={project.isPrivate ? labels.privateRepo[locale] : labels.publicRepo[locale]}
                  aria-label={project.isPrivate ? labels.privateRepo[locale] : labels.publicRepo[locale]}
                >
                  {project.isPrivate ? <LockIcon className="h-3.5 w-3.5" /> : <UnlockIcon className="h-3.5 w-3.5" />}
                </span>
              </div>

              <p className="mt-3 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {project.summary[locale]}
              </p>

              {project.license ? (
                <p className="mt-3 font-mono text-xs" style={{ color: "var(--ok)" }}>
                  {locale === "fr"
                    ? `Open source, licence ${project.license}`
                    : `Open source, ${project.license} license`}
                </p>
              ) : null}

              <div className="mt-auto pt-5">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((key) => (
                    <span
                      key={key}
                      className="rounded-[var(--radius)] border px-2.5 py-1 font-mono text-xs"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-elev)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {stackByKey[key].label}
                    </span>
                  ))}
                  {project.stack.length > 4 ? (
                    <span
                      className="rounded-[var(--radius)] border px-2.5 py-1 font-mono text-xs"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      +{project.stack.length - 4}
                    </span>
                  ) : null}
                </div>

                <div
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex min-h-11 cursor-pointer items-center font-mono text-[0.8125rem] underline-offset-4 hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    {labels.details[locale]}
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 font-mono text-[0.8125rem] underline-offset-4 hover:underline"
                      style={{ color: "var(--text)" }}
                    >
                      {labels.live[locale]}
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  ) : project.offlineDemo ? (
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs"
                      style={{ color: "var(--warn)" }}
                    >
                      <OfflineIcon />
                      {locale === "fr" ? "Hors ligne" : "Offline"}
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 sm:mt-10">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius)] border px-5 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              transitionDuration: "var(--t-fast)",
            }}
          >
            {showAll
              ? labels.showLess[locale]
              : `${labels.showAll[locale]} (${projects.length})`}
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          style={{ backgroundColor: "rgb(0 0 0 / 0.72)", backdropFilter: "blur(6px)" }}
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-[var(--radius)] border p-5 sm:p-8"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="project-modal-title" className="text-2xl font-semibold tracking-tight">
                  {selected.title[locale]}
                </h3>
                <p className="mt-1 font-mono text-xs" style={{ color: "var(--accent)" }}>
                  {selected.role[locale]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius)] border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-2)",
                  color: "var(--text)",
                }}
                aria-label={labels.close[locale]}
              >
                <CloseIcon />
              </button>
            </div>

            <p className="mt-5 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text)" }}>
              {selected.summary[locale]}
            </p>

            {selected.license ? (
              <p className="mt-3 font-mono text-xs" style={{ color: "var(--ok)" }}>
                {locale === "fr"
                  ? `Open source, licence ${selected.license}`
                  : `Open source, ${selected.license} license`}
              </p>
            ) : null}

            <dl className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
              <div>
                <dt className="font-mono text-xs uppercase" style={{ color: "var(--text)" }}>
                  {labels.objective[locale]}
                </dt>
                <dd className="mt-1">{selected.objective[locale]}</dd>
              </div>

              <div>
                <dt className="font-mono text-xs uppercase" style={{ color: "var(--text)" }}>
                  {labels.contribution[locale]}
                </dt>
                <dd className="mt-1">{selected.contribution[locale]}</dd>
              </div>
            </dl>

            {selected.decisions.length > 0 ? (
              <div className="mt-6">
                <p className="font-mono text-xs uppercase" style={{ color: "var(--text)" }}>
                  {labels.decisions[locale]}
                </p>
                <ul className="mt-2 space-y-2 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {selected.decisions.map((decision, idx) => (
                    <li key={idx}>{decision[locale]}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.stack.map((key) => (
                <span
                  key={key}
                  className="rounded-[var(--radius)] border px-2.5 py-1 font-mono text-xs"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-elev)",
                    color: "var(--text-muted)",
                  }}
                >
                  {stackByKey[key].label}
                </span>
              ))}
            </div>

            <div
              className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              {selected.offlineDemo ? (
                <span
                  className="inline-flex items-center gap-2 rounded-[var(--radius)] border px-3 py-1.5 font-mono text-xs"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-2)",
                    color: "var(--warn)",
                  }}
                >
                  <OfflineIcon />
                  {labels.offline[locale]}
                </span>
              ) : (
                <span />
              )}

              <div className="flex flex-wrap items-center gap-4">
                {selected.liveUrl ? (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs underline-offset-4 hover:underline"
                    style={{ color: "var(--text)" }}
                  >
                    {labels.live[locale]}
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                ) : null}

                {selected.repoUrl ? (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs underline-offset-4 hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    {labels.repo[locale]}
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
