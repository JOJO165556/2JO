import { useEffect, useRef, useState } from "react";
import { stackByKey, type L10n, type Locale, type Project, type StackKey } from "../../content";
import { CloseIcon, ExternalLinkIcon, OfflineIcon } from "../primitives/Icons";
import { PhoneFrame } from "./PhoneFrame";

interface ProjectGalleryProps {
  project: Project<StackKey>;
  locale: Locale;
  onClose: () => void;
}

const labels: Record<
  | "objective"
  | "contribution"
  | "decisions"
  | "offline"
  | "repo"
  | "live"
  | "close"
  | "prev"
  | "next"
  | "schemaAlt",
  L10n
> = {
  objective: { fr: "Objectif", en: "Objective" },
  contribution: { fr: "Contribution", en: "Contribution" },
  decisions: { fr: "Décisions techniques", en: "Technical decisions" },
  offline: { fr: "Démo hors ligne, captures", en: "Offline demo, screenshots" },
  repo: { fr: "Code source", en: "Source code" },
  live: { fr: "Voir le site", en: "Live site" },
  close: { fr: "Fermer", en: "Close" },
  prev: { fr: "Image précédente", en: "Previous image" },
  next: { fr: "Image suivante", en: "Next image" },
  schemaAlt: { fr: "Schéma d'architecture", en: "Architecture diagram" },
};

function toResponsiveBase(imagePath: string): string {
  return imagePath.replace(/\.webp$/i, "");
}

/** Accessible project detail modal with keyboard and touch-swipe gallery navigation. */
export function ProjectGallery({ project, locale, onClose }: ProjectGalleryProps) {
  const mediaItems = [
    ...(project.demoVideo ? [{ type: "video" as const, src: project.demoVideo }] : []),
    ...(project.images.length > 0
      ? project.images.map((src) => ({ type: "image" as const, src }))
      : project.architectureSvg
        ? [{ type: "svg" as const, src: project.architectureSvg }]
        : []),
  ];

  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const canNavigate = mediaItems.length > 1;
  const activeMedia = mediaItems[slideIndex];
  const imageOffset = project.demoVideo ? 1 : 0;
  const isActiveMobile =
    activeMedia?.type === "image" &&
    (project.mobileImages?.includes(slideIndex - imageOffset) ?? false);

  useEffect(() => {
    setSlideIndex(0);
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && canNavigate) {
        setSlideIndex((prev) => (prev + 1) % mediaItems.length);
      } else if (event.key === "ArrowLeft" && canNavigate) {
        setSlideIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, canNavigate, mediaItems.length]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!canNavigate || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setSlideIndex((prev) => (prev + 1) % mediaItems.length);
    } else {
      setSlideIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: "rgb(0 0 0 / 0.76)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[var(--radius)] border p-5 sm:p-8"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow)",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 id="project-modal-title" className="text-2xl font-semibold tracking-tight">
              {project.title[locale]}
            </h3>
            <p className="mt-1 font-mono text-[0.8125rem]" style={{ color: "var(--accent)" }}>
              {project.role[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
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

        {activeMedia ? (
          <div
            className="mt-5 overflow-hidden rounded-[var(--radius)] border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {activeMedia.type === "video" ? (
              <video
                src={activeMedia.src}
                controls
                muted
                playsInline
                preload="metadata"
                className="aspect-[16/10] w-full bg-black object-contain"
              />
            ) : activeMedia.type === "svg" ? (
              <img
                src={activeMedia.src}
                alt={`${labels.schemaAlt[locale]} ${project.title[locale]}`}
                width={640}
                height={400}
                className="aspect-[16/10] w-full object-contain"
              />
            ) : isActiveMobile ? (
              <PhoneFrame size="modal">
                <picture className="block h-full w-full">
                  <source
                    type="image/avif"
                    srcSet={`${toResponsiveBase(activeMedia.src)}-800.avif 800w, ${toResponsiveBase(activeMedia.src)}-1600.avif 1600w`}
                    sizes="320px"
                  />
                  <source
                    type="image/webp"
                    srcSet={`${toResponsiveBase(activeMedia.src)}-800.webp 800w, ${toResponsiveBase(activeMedia.src)}-1600.webp 1600w`}
                    sizes="320px"
                  />
                  <img
                    src={`${toResponsiveBase(activeMedia.src)}-800.webp`}
                    alt={`${project.title[locale]} (${slideIndex + 1}/${mediaItems.length})`}
                    width={480}
                    height={1024}
                    loading={slideIndex === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </PhoneFrame>
            ) : (
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${toResponsiveBase(activeMedia.src)}-800.avif 800w, ${toResponsiveBase(activeMedia.src)}-1600.avif 1600w`}
                  sizes="(max-width: 768px) 100vw, 640px"
                />
                <source
                  type="image/webp"
                  srcSet={`${toResponsiveBase(activeMedia.src)}-800.webp 800w, ${toResponsiveBase(activeMedia.src)}-1600.webp 1600w`}
                  sizes="(max-width: 768px) 100vw, 640px"
                />
                <img
                  src={`${toResponsiveBase(activeMedia.src)}-800.webp`}
                  alt={`${project.title[locale]} (${slideIndex + 1}/${mediaItems.length})`}
                  width={1600}
                  height={1000}
                  loading={slideIndex === 0 ? "eager" : "lazy"}
                  className="aspect-[16/10] w-full object-cover"
                />
              </picture>
            )}

            {canNavigate ? (
              <div
                className="flex items-center justify-between border-t px-3 py-2 font-mono text-xs"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elev)" }}
              >
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length)
                  }
                  className="min-h-11 cursor-pointer px-3"
                  style={{ color: "var(--accent)" }}
                  aria-label={labels.prev[locale]}
                >
                  {locale === "fr" ? "Précédente" : "Prev"}
                </button>
                <span style={{ color: "var(--text-muted)" }}>
                  {slideIndex + 1} / {mediaItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % mediaItems.length)}
                  className="min-h-11 cursor-pointer px-3"
                  style={{ color: "var(--accent)" }}
                  aria-label={labels.next[locale]}
                >
                  {locale === "fr" ? "Suivante" : "Next"}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        <p className="mt-5 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text)" }}>
          {project.summary[locale]}
        </p>

        {project.license ? (
          <p className="mt-3 font-mono text-xs" style={{ color: "var(--ok)" }}>
            {locale === "fr"
              ? `Open source, licence ${project.license}`
              : `Open source, ${project.license} license`}
          </p>
        ) : null}

        <dl
          className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          <div>
            <dt className="font-mono text-xs uppercase" style={{ color: "var(--text)" }}>
              {labels.objective[locale]}
            </dt>
            <dd className="mt-1">{project.objective[locale]}</dd>
          </div>

          <div>
            <dt className="font-mono text-xs uppercase" style={{ color: "var(--text)" }}>
              {labels.contribution[locale]}
            </dt>
            <dd className="mt-1">{project.contribution[locale]}</dd>
          </div>
        </dl>

        {project.decisions.length > 0 ? (
          <div className="mt-6">
            <p className="font-mono text-xs uppercase" style={{ color: "var(--text)" }}>
              {labels.decisions[locale]}
            </p>
            <ul
              className="mt-2 space-y-2 text-[0.9375rem] leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {project.decisions.map((decision, idx) => (
                <li key={idx}>{decision[locale]}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((key) => (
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
          {project.offlineDemo ? (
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
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs underline-offset-4 hover:underline"
                style={{ color: "var(--text)" }}
              >
                {labels.live[locale]}
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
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
  );
}
