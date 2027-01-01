import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { projects, stackByKey, type L10n, type Project, type StackKey } from "../../content";
import { useReducedMotion } from "../../perf/useReducedMotion";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  LockIcon,
  OfflineIcon,
  UnlockIcon,
} from "../primitives/Icons";
import { SectionHeading } from "../primitives/SectionHeading";
import { ProjectGallery } from "../projects/ProjectGallery";
import { PhoneFrame } from "../projects/PhoneFrame";

const labels: Record<
  | "title"
  | "subtitle"
  | "live"
  | "details"
  | "showAll"
  | "showLess"
  | "deckLabel"
  | "privateRepo"
  | "publicRepo",
  L10n
> = {
  title: { fr: "Projets", en: "Projects" },
  subtitle: {
    fr: "Sélection des projets mis en avant. Cliquez sur une fiche pour ouvrir la galerie, l'objectif, ma contribution et les décisions techniques.",
    en: "Featured projects first. Click any card to open the gallery, objective, contribution, and technical decisions.",
  },
  live: { fr: "Voir le site", en: "Live site" },
  details: { fr: "Voir les détails", en: "View details" },
  showAll: { fr: "Voir tous les projets", en: "Show all projects" },
  showLess: { fr: "Réduire", en: "Show less" },
  deckLabel: { fr: "PROJETS", en: "PROJECTS" },
  privateRepo: { fr: "Code privé", en: "Private code" },
  publicRepo: { fr: "Code public", en: "Public code" },
};

const featuredOrder = [
  "deedbook",
  "distrib-plus",
  "cir",
  "cryptotracker-lab",
  "speedup-lab",
  "church-platform",
];

function getInitials(text: string): string {
  return text
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

type DomainFilter = "all" | "backend" | "mobile" | "web";

const filterLabels: Record<DomainFilter, L10n> = {
  all: { fr: "Tous", en: "All" },
  backend: { fr: "Backend", en: "Backend" },
  mobile: { fr: "Mobile", en: "Mobile" },
  web: { fr: "Web", en: "Web" },
};

const backendKeys = new Set<string>([
  "fastapi",
  "django",
  "django-ninja",
  "django-channels",
  "nestjs",
  "flask",
  "celery",
  "graphql",
  "grpc",
  "websockets",
  "postgresql",
  "mysql",
  "redis",
  "mongodb",
  "neo4j",
  "duckdb",
  "dbt",
  "prefect",
  "docker",
  "bash",
]);

function matchesDomain(project: Project<StackKey>, filter: DomainFilter): boolean {
  if (filter === "all") return true;
  const s = project.stack as readonly string[];
  if (filter === "mobile") return s.includes("flutter") || s.includes("dart");
  if (filter === "web") return s.includes("react") || s.includes("nextjs") || s.includes("vue");
  return s.some((key) => backendKeys.has(key));
}

/** Projects section dealing cards one by one from a labeled deck into a uniform grid. */
export function ProjectsSection() {
  const locale = usePortfolioStore((s) => s.locale);
  const reducedMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [selected, setSelected] = useState<Project<StackKey> | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false,
  );
  const [showDeck, setShowDeck] = useState(!reducedMotion);
  const [remainingCount, setRemainingCount] = useState(isMobile ? 3 : featuredOrder.length);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const hasDealtRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const featured = featuredOrder
    .map((id) => projects.find((project) => project.id === id))
    .filter((item): item is Project<StackKey> => item !== undefined);

  const others = projects.filter((project) => !featuredOrder.includes(project.id));
  const allOrdered = [...featured, ...others];
  const visible = showAll
    ? allOrdered.filter((project) => matchesDomain(project, domainFilter))
    : isMobile
      ? featured.slice(0, 3)
      : featured;

  const dealFromDeck = useCallback(() => {
    const container = gridRef.current;
    const deck = deckRef.current;
    if (!container || !deck) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-project-card]"));
    if (cards.length === 0) return;

    const deckRect = deck.getBoundingClientRect();
    const deckCenterX = deckRect.left + deckRect.width / 2;
    const deckCenterY = deckRect.top + deckRect.height / 2;

    gsap.killTweensOf(cards);
    gsap.killTweensOf(deck);
    setRemainingCount(cards.length);

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const dx = deckCenterX - (rect.left + rect.width / 2);
      const dy = deckCenterY - (rect.top + rect.height / 2);
      const startRotation = index % 2 === 0 ? -12 : 12;

      gsap.fromTo(
        card,
        {
          x: dx,
          y: dy,
          scale: 0.42,
          rotation: startRotation,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.75,
          delay: index * 0.28,
          ease: "power3.out",
          clearProps: "transform",
          onStart: () => {
            setRemainingCount(Math.max(0, cards.length - (index + 1)));
          },
          onComplete: () => {
            if (index === cards.length - 1) {
              gsap.to(deck, {
                opacity: 0,
                scale: 0.85,
                duration: 0.35,
                ease: "power2.out",
                onComplete: () => setShowDeck(false),
              });
            }
          },
        },
      );
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setShowDeck(false);
      return;
    }

    const container = gridRef.current;
    if (!container || hasDealtRef.current) return;

    // Keep cards hidden while waiting inside the deck
    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-project-card]"));
    gsap.set(cards, { opacity: 0 });

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        hasDealtRef.current = true;
        dealFromDeck();
      },
      { threshold: 0.08 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [reducedMotion, dealFromDeck]);

  const handleCardMove = (event: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.borderColor = "var(--accent)";
    card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px) scale(1.015)`;
  };

  const handleCardLeave = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.style.borderColor = "var(--border)";
    event.currentTarget.style.transform = "";
  };

  return (
    <section
      id="projets"
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div
        className="relative overflow-hidden rounded-[var(--radius)] border p-5 sm:p-8 lg:p-10"
        style={{
          borderColor: "rgb(217 154 78 / 0.22)",
          backgroundColor: "var(--panel-alt)",
        }}
      >
        {/* Full-span layered volumetric cloud canopy crowning the project factory */}
        <svg
          viewBox="0 0 1200 190"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 h-36 w-full opacity-55 sm:h-44"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cloud-canopy-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 190 L 0 132 Q 70 74 165 88 Q 225 18 355 40 Q 435 4 545 48 Q 625 8 740 42 Q 845 6 960 56 Q 1065 36 1145 96 Q 1180 100 1200 122 L 1200 190 Z"
            fill="url(#cloud-canopy-fill)"
          />
          <path
            d="M 0 132 Q 70 74 165 88 Q 225 18 355 40 Q 435 4 545 48 Q 625 8 740 42 Q 845 6 960 56 Q 1065 36 1145 96 Q 1180 100 1200 122"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.38"
            strokeWidth="1.4"
          />
          <path
            d="M 90 190 Q 150 112 260 120 Q 335 66 465 86 Q 555 56 670 90 Q 770 62 885 104 Q 1000 84 1105 140 L 1200 190"
            fill="none"
            stroke="var(--text)"
            strokeOpacity="0.1"
            strokeWidth="1.1"
          />
        </svg>

        <SectionHeading
          index="02"
          title={labels.title[locale]}
          subtitle={labels.subtitle[locale]}
        />

        {showAll ? (
          <div
            className="mb-6 flex flex-wrap items-center gap-2"
            role="group"
            aria-label={locale === "fr" ? "Filtrer les projets" : "Filter projects"}
          >
            {(["all", "backend", "mobile", "web"] as DomainFilter[]).map((key) => {
              const active = domainFilter === key;
              const count = allOrdered.filter((p) => matchesDomain(p, key)).length;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDomainFilter(key)}
                  aria-pressed={active}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[var(--radius)] border px-4 font-mono text-xs transition-colors"
                  style={{
                    borderColor: active ? "var(--accent)" : "var(--border)",
                    backgroundColor: active ? "var(--surface-2)" : "var(--surface)",
                    color: active ? "var(--accent)" : "var(--text-muted)",
                    transitionDuration: "var(--t-fast)",
                  }}
                >
                  <span>{filterLabels[key][locale]}</span>
                  <span style={{ opacity: 0.72 }}>({count})</span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="relative">
          {showDeck && !reducedMotion ? (
            <div
              className="pointer-events-none sticky top-24 z-20 flex justify-center pb-4"
              aria-hidden="true"
            >
              <div ref={deckRef} className="relative h-32 w-24 sm:h-36 sm:w-28">
                {/* Stacked backing cards */}
                <div
                  className="absolute inset-0 rounded-[var(--radius)] border"
                  style={{
                    backgroundColor: "var(--bg-elev)",
                    borderColor: "var(--border)",
                    transform: "translate(6px, 6px) rotate(4deg)",
                  }}
                />
                <div
                  className="absolute inset-0 rounded-[var(--radius)] border"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                    transform: "translate(3px, 3px) rotate(2deg)",
                  }}
                />
                {/* Top cover card labeled PROJETS */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-[var(--radius)] border-2 p-2 text-center"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: "var(--accent)",
                    boxShadow: "0 16px 36px rgb(0 0 0 / 0.55)",
                  }}
                >
                  <span
                    className="font-mono text-[11px] font-bold tracking-widest"
                    style={{ color: "var(--accent)" }}
                  >
                    {labels.deckLabel[locale]}
                  </span>
                  <span
                    className="mt-2 font-mono text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {remainingCount}
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((project, index) => {
              const firstImage = project.images[0];
              const firstBase = firstImage ? firstImage.replace(/\.webp$/i, "") : "";
              return (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  data-project-card
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className="flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius)] border transition-[border-color,transform] will-change-transform"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                    transitionDuration: "var(--t-fast)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="relative block w-full cursor-pointer overflow-hidden border-b text-left"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                    aria-label={`${labels.details[locale]} : ${project.title[locale]}`}
                  >
                    {firstImage ? (
                      project.mobileImages?.includes(0) ? (
                        <PhoneFrame size="card">
                          <img
                            src={`${firstBase}-800.webp`}
                            alt={project.title[locale]}
                            width={480}
                            height={1024}
                            loading={index === 0 ? "eager" : "lazy"}
                            className="h-full w-full object-cover object-top"
                          />
                        </PhoneFrame>
                      ) : (
                        <img
                          src={`${firstBase}-800.webp`}
                          alt={project.title[locale]}
                          width={800}
                          height={500}
                          loading={index === 0 ? "eager" : "lazy"}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      )
                    ) : project.architectureSvg ? (
                      <img
                        src={project.architectureSvg}
                        alt={project.title[locale]}
                        width={640}
                        height={400}
                        loading={index === 0 ? "eager" : "lazy"}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    ) : (
                      <div
                        className="flex aspect-[16/10] w-full items-center justify-center font-mono text-2xl font-semibold tracking-widest"
                        style={{ color: "var(--accent)", backgroundColor: "var(--bg-elev)" }}
                      >
                        {getInitials(project.title[locale])}
                      </div>
                    )}

                    {project.demoVideo ? (
                      <span
                        className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-[6px] border px-2 py-0.5 font-mono text-[11px] font-medium backdrop-blur-sm"
                        style={{
                          borderColor: "rgb(217 154 78 / 0.55)",
                          backgroundColor: "rgb(17 17 16 / 0.82)",
                          color: "#d99a4e",
                        }}
                      >
                        {locale === "fr" ? "Démo vidéo" : "Video demo"}
                      </span>
                    ) : project.images.length > 1 ? (
                      <span
                        className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-[6px] border px-2 py-0.5 font-mono text-[11px] backdrop-blur-sm"
                        style={{
                          borderColor: "rgb(255 255 255 / 0.2)",
                          backgroundColor: "rgb(17 17 16 / 0.78)",
                          color: "#eceae4",
                        }}
                      >
                        {project.images.length} {locale === "fr" ? "vues" : "views"}
                      </span>
                    ) : null}
                  </button>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold leading-snug tracking-tight">
                          {project.title[locale]}
                        </h3>
                        <p
                          className="mt-1 font-mono text-[0.8125rem]"
                          style={{ color: "var(--accent)" }}
                        >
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
                        title={
                          project.isPrivate ? labels.privateRepo[locale] : labels.publicRepo[locale]
                        }
                        aria-label={
                          project.isPrivate ? labels.privateRepo[locale] : labels.publicRepo[locale]
                        }
                      >
                        {project.isPrivate ? (
                          <LockIcon className="h-3.5 w-3.5" />
                        ) : (
                          <UnlockIcon className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>

                    <p
                      className="mt-3 text-[0.9375rem] leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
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
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <button
            type="button"
            onClick={() => {
              if (!showAll) {
                setShowAll(true);
                return;
              }

              const scrollToProjects = () => {
                window.requestAnimationFrame(() => {
                  const section = document.getElementById("projets");
                  if (!section) return;
                  const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - 72);
                  window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
                });
              };

              const container = gridRef.current;
              const baseCount = isMobile ? 3 : featured.length;
              const extraCards = container
                ? Array.from(container.querySelectorAll<HTMLElement>("[data-project-card]")).slice(
                    baseCount,
                  )
                : [];

              const resetAndCollapse = () => {
                setShowAll(false);
                setDomainFilter("all");
                scrollToProjects();
              };

              if (reducedMotion || extraCards.length === 0) {
                resetAndCollapse();
                return;
              }

              gsap.killTweensOf(extraCards);
              gsap.to(extraCards, {
                opacity: 0,
                scale: 0.94,
                y: -14,
                duration: 0.28,
                stagger: { amount: 0.14, from: "end" },
                ease: "power2.in",
                onComplete: resetAndCollapse,
              });
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius)] border px-5 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              transitionDuration: "var(--t-fast)",
            }}
          >
            {showAll ? labels.showLess[locale] : `${labels.showAll[locale]} (${projects.length})`}
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {selected ? (
        <ProjectGallery project={selected} locale={locale} onClose={() => setSelected(null)} />
      ) : null}
    </section>
  );
}
