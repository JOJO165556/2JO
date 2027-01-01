import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  credentials,
  education,
  experiences,
  links,
  profile,
  projects,
  stackByKey,
  stackCategoryLabels,
  stackItems,
  type L10n,
  type Locale,
  type StackCategory,
} from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import "./cv.css";

const cvLabels: Record<
  | "back"
  | "print"
  | "download"
  | "summary"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "certifications"
  | "present",
  L10n
> = {
  back: { fr: "Retour au portfolio", en: "Back to portfolio" },
  print: { fr: "Imprimer / Enregistrer PDF", en: "Print / Save PDF" },
  download: { fr: "Télécharger PDF", en: "Download PDF" },
  summary: { fr: "Profil", en: "Profile" },
  experience: { fr: "Expériences", en: "Experience" },
  projects: { fr: "Projets sélectionnés", en: "Selected projects" },
  education: { fr: "Formation", en: "Education" },
  skills: { fr: "Compétences techniques", en: "Technical skills" },
  certifications: { fr: "Certifications", en: "Certifications" },
  present: { fr: "Présent", en: "Present" },
};

const skillCategories: StackCategory[] = [
  "language",
  "backend",
  "database",
  "frontend",
  "devops",
];

const cvProjectOrder = [
  "deedbook",
  "cir",
  "cryptotracker-lab",
  "church-platform",
  "marketflow-backend",
];

function formatDate(value: string, locale: Locale): string {
  const parts = value.split("-");
  const [year, month, day] = parts;
  if (!year) return value;
  if (month && day) {
    return locale === "fr" ? `${day}/${month}/${year}` : `${year}-${month}-${day}`;
  }
  if (month) {
    return `${month}/${year}`;
  }
  return year;
}

function formatRange(
  start: string,
  end: string | undefined,
  locale: Locale,
  present: string,
): string {
  return `${formatDate(start, locale)} - ${end ? formatDate(end, locale) : present}`;
}

/** Single-page single-column A4 ATS-friendly CV rendered directly from src/content/. */
export function CvPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const storeLocale = usePortfolioStore((s) => s.locale);
  const setStoreLocale = usePortfolioStore((s) => s.setLocale);

  const paramLang = searchParams.get("lang");
  const locale: Locale =
    paramLang === "fr" || paramLang === "en" ? paramLang : storeLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
    setStoreLocale(locale);
  }, [locale, setStoreLocale]);

  const email = `${links.emailParts.user}@${links.emailParts.domain}`;
  const cvExperiences = experiences.filter((e) => e.inCv);
  const cvEducation = education.filter((e) => e.inCv);
  const cvProjects = projects
    .filter((p) => p.inCv && cvProjectOrder.includes(p.id))
    .sort((a, b) => cvProjectOrder.indexOf(a.id) - cvProjectOrder.indexOf(b.id));
  const cvCerts = credentials.filter((c) => c.inCv);

  const switchLang = (next: Locale) => {
    setStoreLocale(next);
    setSearchParams({ lang: next });
  };

  return (
    <div className="cv-shell">
      <div className="cv-toolbar">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-[var(--radius)] border px-4 font-mono text-xs transition-colors"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
            color: "var(--text)",
          }}
        >
          {cvLabels.back[locale]}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => switchLang(locale === "fr" ? "en" : "fr")}
            className="min-h-11 min-w-11 cursor-pointer rounded-[var(--radius)] border px-3 font-mono text-xs uppercase"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            {locale === "fr" ? "EN" : "FR"}
          </button>

          <a
            href={links.cvPdf[locale]}
            download
            className="inline-flex min-h-11 items-center rounded-[var(--radius)] border px-4 font-mono text-xs"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            {cvLabels.download[locale]} ({locale.toUpperCase()})
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-11 cursor-pointer rounded-[var(--radius)] px-4 font-mono text-xs font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            {cvLabels.print[locale]}
          </button>
        </div>
      </div>

      <article className="cv-sheet">
        <header
          style={{
            borderBottom: "2px solid #141413",
            paddingBottom: "8pt",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: "4pt 12pt",
            }}
          >
            <h1>{profile.fullName}</h1>
            <span className="cv-meta" style={{ fontSize: "8pt" }}>
              {profile.location[locale]}
              {profile.drivingLicense ? ` | ${profile.drivingLicense[locale]}` : ""}
            </span>
          </div>

          <p
            style={{
              marginTop: "2.5pt",
              fontSize: "10.5pt",
              fontWeight: 600,
              color: "#8c5a1e",
            }}
          >
            {profile.roleTitle[locale]}
          </p>

          <p className="cv-meta" style={{ marginTop: "4pt", lineHeight: 1.55 }}>
            <a href={`mailto:${email}`}>{email}</a> | +228 93 98 38 06 |{" "}
            <a href={links.githubUrl}>github.com/JOJO165556</a> |{" "}
            <a href={links.linkedinUrl}>linkedin.com/in/josue-hounkpati</a> |{" "}
            <a href={links.credlyUrl}>credly.com/users/josue-hounkpati</a>
          </p>
        </header>

        <section className="cv-section">
          <h2>{cvLabels.summary[locale]}</h2>
          <p className="cv-muted">
            {profile.goals[0]?.[locale]} {profile.goals[1]?.[locale]}
          </p>
        </section>

        <section className="cv-section">
          <h2>{cvLabels.experience[locale]}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "6pt" }}>
            {cvExperiences.map((exp) => (
              <div key={exp.id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "6pt",
                  }}
                >
                  <strong style={{ fontSize: "9.2pt" }}>
                    {exp.role[locale]}, {exp.org[locale]}
                  </strong>
                  <span className="cv-meta" style={{ whiteSpace: "nowrap" }}>
                    {formatRange(exp.start, exp.end, locale, cvLabels.present[locale])}
                  </span>
                </div>
                <ul
                  className="cv-muted"
                  style={{
                    marginTop: "1.5pt",
                    paddingLeft: "12pt",
                    listStyleType: "disc",
                  }}
                >
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} style={{ marginTop: "1pt" }}>
                      {bullet[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2>{cvLabels.projects[locale]}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "5pt" }}>
            {cvProjects.map((project) => (
              <div key={project.id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "6pt",
                  }}
                >
                  <strong style={{ fontSize: "8.9pt" }}>
                    {project.title[locale]}
                    {project.license
                      ? locale === "fr"
                        ? ` (licence ${project.license})`
                        : ` (${project.license} license)`
                      : ""}
                  </strong>
                  <span className="cv-meta" style={{ textAlign: "right" }}>
                    {project.stack
                      .slice(0, 5)
                      .map((k) => stackByKey[k].label)
                      .join(", ")}
                  </span>
                </div>
                <p className="cv-muted" style={{ marginTop: "0.5pt" }}>
                  {project.summary[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2>{cvLabels.education[locale]}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "4pt" }}>
            {cvEducation.map((edu) => (
              <div key={edu.id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "6pt",
                  }}
                >
                  <strong style={{ fontSize: "8.9pt" }}>
                    {edu.school} | {edu.degree[locale]}
                  </strong>
                  <span className="cv-meta" style={{ whiteSpace: "nowrap" }}>
                    {formatRange(edu.start, edu.end, locale, cvLabels.present[locale])}
                  </span>
                </div>
                {edu.details ? <p className="cv-meta">{edu.details[locale]}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2>{cvLabels.skills[locale]}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5pt" }}>
            {skillCategories.map((category) => {
              const items = stackItems.filter((s) => s.category === category && s.inCv);
              if (items.length === 0) return null;
              return (
                <div key={category}>
                  <strong style={{ fontSize: "8.2pt", color: "#111110" }}>
                    {stackCategoryLabels[category][locale]} :{" "}
                  </strong>
                  <span className="cv-muted" style={{ fontSize: "8.2pt" }}>
                    {items.map((i) => i.label).join(", ")}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="cv-section">
          <h2>{cvLabels.certifications[locale]}</h2>
          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3pt 12pt",
              listStyle: "none",
              padding: 0,
            }}
          >
            {cvCerts.map((cert) => (
              <li key={cert.id} style={{ fontSize: "8.1pt", lineHeight: 1.28 }}>
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontWeight: 700,
                      textDecoration: "underline",
                      textUnderlineOffset: "2px",
                    }}
                  >
                    {cert.title}
                  </a>
                ) : (
                  <strong>{cert.title}</strong>
                )}
                <span className="cv-meta">
                  {" "}
                  ({cert.issuer}, {formatDate(cert.date, locale)})
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
