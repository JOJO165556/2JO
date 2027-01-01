import { education, experiences, profile, type L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { formatRange } from "../../utils/formatDate";
import { SectionHeading } from "../primitives/SectionHeading";

const labels: Record<
  "title" | "subtitle" | "journey" | "goals" | "experience" | "education" | "principles" | "present",
  L10n
> = {
  title: { fr: "Profil et parcours", en: "Profile and background" },
  subtitle: {
    fr: "Un parcours orienté backend, structuré par la pratique et appuyé par des projets concrets.",
    en: "A backend-oriented path shaped by hands-on engineering and verifiable projects.",
  },
  journey: { fr: "Parcours", en: "Journey" },
  goals: { fr: "Objectifs", en: "Goals" },
  experience: { fr: "Expériences", en: "Experience" },
  education: { fr: "Formation", en: "Education" },
  principles: { fr: "Façon de travailler", en: "How I work" },
  present: { fr: "Présent", en: "Present" },
};

/** Profile section combining narrative, goals, work experience, education, and evidence. */
export function ProfileSection() {
  const locale = usePortfolioStore((s) => s.locale);

  return (
    <section
      id="profil"
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div
        className="blueprint-grid relative rounded-[var(--radius)] border p-5 sm:p-8 lg:p-10"
        style={{
          borderColor: "rgb(217 154 78 / 0.28)",
          backgroundColor: "rgb(20 20 18 / 0.92)",
          boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.04)",
        }}
      >
        {/* Architectural drafting registration marks */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l" style={{ borderColor: "var(--accent)" }} aria-hidden="true" />
        <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r" style={{ borderColor: "var(--accent)" }} aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l" style={{ borderColor: "var(--accent)" }} aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r" style={{ borderColor: "var(--accent)" }} aria-hidden="true" />

        <div
          className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-xs"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          aria-hidden="true"
        >
          <span>ARCH / BLUEPRINT-01</span>
          <span style={{ color: "var(--accent)" }}>REV 2026</span>
        </div>

        <SectionHeading
          index="01"
          title={labels.title[locale]}
          subtitle={labels.subtitle[locale]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-7">
            <div>
              <h3 className="mb-3 font-mono text-xs tracking-widest uppercase" style={{ color: "var(--accent)" }}>
                {labels.journey[locale]}
              </h3>
              <div className="space-y-3 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {profile.journey.map((paragraph, idx) => (
                  <p key={idx}>{paragraph[locale]}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-xs tracking-widest uppercase" style={{ color: "var(--accent)" }}>
                {labels.goals[locale]}
              </h3>
              <div className="space-y-3 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {profile.goals.map((paragraph, idx) => (
                  <p key={idx}>{paragraph[locale]}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div>
              <h3 className="mb-4 font-mono text-xs tracking-widest uppercase" style={{ color: "var(--accent)" }}>
                {labels.experience[locale]}
              </h3>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <article
                    key={exp.id}
                    className="rounded-[var(--radius)] border p-4 sm:p-5"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                      {formatRange(exp.start, exp.end, locale, labels.present[locale])}
                    </p>
                    <h4 className="mt-1 text-base font-semibold">{exp.role[locale]}</h4>
                    <p className="text-sm" style={{ color: "var(--accent)" }}>
                      {exp.org[locale]} ({exp.location[locale]})
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet[locale]}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-xs tracking-widest uppercase" style={{ color: "var(--accent)" }}>
                {labels.education[locale]}
              </h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-[var(--radius)] border p-4 sm:p-5"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                      {formatRange(edu.start, edu.end, locale, labels.present[locale])}
                    </p>
                    <h4 className="mt-1 text-base font-semibold">{edu.school}</h4>
                    <p className="text-sm" style={{ color: "var(--text)" }}>
                      {edu.degree[locale]}
                    </p>
                    {edu.details ? (
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                        {edu.details[locale]}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <h3 className="mb-4 font-mono text-xs tracking-widest uppercase sm:mb-5" style={{ color: "var(--accent)" }}>
            {labels.principles[locale]}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
            {profile.principles.map((principle) => (
              <article
                key={principle.id}
                className="flex h-full min-w-0 flex-col justify-between rounded-[var(--radius)] border p-5 sm:p-6"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div>
                  <h4 className="text-lg font-semibold">{principle.title[locale]}</h4>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {principle.description[locale]}
                  </p>
                </div>
                <a
                  href={`#project-${principle.evidenceProjectId}`}
                  className="mt-5 inline-flex min-h-11 items-center font-mono text-xs underline-offset-4 hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  {principle.evidenceLabel[locale]}
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
