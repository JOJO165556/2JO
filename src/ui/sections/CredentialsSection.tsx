import { useState } from "react";
import {
  credentialKindLabels,
  credentials,
  credentialTopicLabels,
  links,
  type CredentialKind,
  type CredentialTopic,
  type L10n,
} from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { ChevronDownIcon, ExternalLinkIcon } from "../primitives/Icons";
import { SectionHeading } from "../primitives/SectionHeading";

const labels: Record<
  "title" | "subtitle" | "allTopics" | "showAll" | "showLess" | "verify" | "expires" | "id" | "credly",
  L10n
> = {
  title: { fr: "Certifications et formations", en: "Certifications and training" },
  subtitle: {
    fr: "Séparation stricte entre certifications validées par examen et parcours de formation ou badges.",
    en: "Strict separation between exam-based certifications and completed courses or badges.",
  },
  allTopics: { fr: "Tous les thèmes", en: "All topics" },
  showAll: { fr: "Voir tout", en: "Show all" },
  showLess: { fr: "Réduire", en: "Show less" },
  verify: { fr: "Vérifier", en: "Verify" },
  expires: { fr: "Valide jusqu'au", en: "Valid until" },
  id: { fr: "ID", en: "ID" },
  credly: { fr: "Profil Credly", en: "Credly profile" },
};

const topicOrder: CredentialTopic[] = ["dev-data", "cloud-infra", "security-network", "other"];

/** Two-level DOM credentials gallery keeping exam certifications strictly separated from courses. */
export function CredentialsSection() {
  const locale = usePortfolioStore((s) => s.locale);
  const [kind, setKind] = useState<CredentialKind>("certification");
  const [topic, setTopic] = useState<CredentialTopic | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const byKind = credentials.filter((item) => item.kind === kind);
  const byTopic = topic === "all" ? byKind : byKind.filter((item) => item.topic === topic);

  const shouldCollapse = kind === "certification" && topic === "all" && !expanded;
  const visible = shouldCollapse ? byTopic.filter((item) => item.featured) : byTopic;
  const canToggleExpand = kind === "certification" && topic === "all" && byTopic.length > 4;

  return (
    <section
      id="certifications"
      className="border-t py-14 sm:py-20 lg:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          title={labels.title[locale]}
          subtitle={labels.subtitle[locale]}
        />

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6 sm:gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={labels.title[locale]}>
            {(["certification", "training"] as CredentialKind[]).map((value) => {
              const active = kind === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setKind(value);
                    setTopic("all");
                  }}
                  className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-4 text-sm font-medium transition-colors"
                  style={{
                    borderColor: active ? "var(--accent)" : "var(--border)",
                    backgroundColor: active ? "var(--accent)" : "var(--surface)",
                    color: active ? "var(--accent-ink)" : "var(--text)",
                    transitionDuration: "var(--t-fast)",
                  }}
                >
                  {credentialKindLabels[value][locale]}
                </button>
              );
            })}
          </div>

          <a
            href={links.credlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs underline-offset-4 hover:underline"
            style={{ color: "var(--accent)" }}
          >
            {labels.credly[locale]}
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mb-6 flex flex-wrap gap-2 sm:mb-8">
          <button
            type="button"
            onClick={() => setTopic("all")}
            className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-3.5 font-mono text-xs transition-colors"
            style={{
              borderColor: topic === "all" ? "var(--accent)" : "var(--border)",
              backgroundColor: topic === "all" ? "var(--surface-2)" : "transparent",
              color: topic === "all" ? "var(--accent)" : "var(--text-muted)",
              transitionDuration: "var(--t-fast)",
            }}
          >
            {labels.allTopics[locale]}
          </button>

          {topicOrder.map((t) => {
            const active = topic === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-3.5 font-mono text-xs transition-colors"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  backgroundColor: active ? "var(--surface-2)" : "transparent",
                  color: active ? "var(--accent)" : "var(--text-muted)",
                  transitionDuration: "var(--t-fast)",
                }}
              >
                {credentialTopicLabels[t][locale]}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {visible.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col rounded-[var(--radius)] border p-5 sm:p-6"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-[0.8125rem]" style={{ color: "var(--accent)" }}>
                  {item.issuer}
                </p>
                <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  {item.date}
                </p>
              </div>

              <h3 className="mt-2 text-lg font-semibold leading-snug">{item.title}</h3>

              <p className="mt-2.5 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {item.description[locale]}
              </p>

              <div
                className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 font-mono text-[0.8125rem]"
                style={{ color: "var(--text-muted)" }}
              >
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {item.expires ? (
                    <span>
                      {labels.expires[locale]} {item.expires}
                    </span>
                  ) : null}
                  {item.credentialId ? (
                    <span>
                      {labels.id[locale]}: {item.credentialId}
                    </span>
                  ) : null}
                </div>

                {item.verifyUrl ? (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    {labels.verify[locale]}
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {canToggleExpand ? (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius)] border px-5 text-sm font-medium transition-colors"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--text)",
                transitionDuration: "var(--t-fast)",
              }}
            >
              {expanded
                ? labels.showLess[locale]
                : `${labels.showAll[locale]} (${byTopic.length})`}
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
