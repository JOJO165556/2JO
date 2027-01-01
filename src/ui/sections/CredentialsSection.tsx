import { useEffect, useRef, useState } from "react";
import {
  credentialKindLabels,
  credentials,
  credentialTopicLabels,
  links,
  type Credential,
  type CredentialTopic,
  type L10n,
} from "../../content";
import { useReducedMotion } from "../../perf/useReducedMotion";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { formatDate } from "../../utils/formatDate";
import { CloseIcon, ExternalLinkIcon } from "../primitives/Icons";
import { SectionHeading } from "../primitives/SectionHeading";

const labels: Record<
  | "title"
  | "subtitle"
  | "allTopics"
  | "verify"
  | "expires"
  | "id"
  | "credly"
  | "certNote"
  | "trainingNote"
  | "prev"
  | "next"
  | "empty"
  | "pause"
  | "play"
  | "tapHint"
  | "zoom"
  | "close",
  L10n
> = {
  title: { fr: "Certifications et formations", en: "Certifications and training" },
  subtitle: {
    fr: "Anneau interactif pour les certifications validées par examen, et flux en orbite pour les badges et parcours.",
    en: "Interactive ring for exam-based certifications, and an orbital stream for badges and courses.",
  },
  allTopics: { fr: "Tous les thèmes", en: "All topics" },
  verify: { fr: "Vérifier", en: "Verify" },
  expires: { fr: "Expire", en: "Expires" },
  id: { fr: "ID", en: "ID" },
  credly: { fr: "Profil Credly", en: "Credly profile" },
  certNote: { fr: "Examen ou évaluation notée", en: "Exam or graded assessment" },
  trainingNote: { fr: "Parcours suivis et badges", en: "Completed courses and badges" },
  prev: { fr: "Précédent", en: "Previous" },
  next: { fr: "Suivant", en: "Next" },
  empty: {
    fr: "Aucune entrée dans ce thème.",
    en: "No entries for this topic.",
  },
  pause: { fr: "Pause", en: "Pause" },
  play: { fr: "Reprendre", en: "Resume" },
  tapHint: {
    fr: "Cliquez ou survolez un badge pour afficher ses détails.",
    en: "Click or hover a badge to inspect its details.",
  },
  zoom: { fr: "Agrandir le certificat", en: "Zoom certificate" },
  close: { fr: "Fermer", en: "Close" },
};

const topicOrder: CredentialTopic[] = ["dev-data", "cloud-infra", "security-network", "other"];

/** Interactive horizontal ring showcasing one exam certification in focus at a time. */
function CertificationsRing({
  items,
  locale,
  reducedMotion,
  onZoom,
}: {
  items: Credential[];
  locale: "fr" | "en";
  reducedMotion: boolean;
  onZoom: (item: Credential) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [items.length]);

  if (items.length === 0) {
    return (
      <p className="py-8 text-sm" style={{ color: "var(--text-muted)" }}>
        {labels.empty[locale]}
      </p>
    );
  }

  const safeIndex = activeIndex % items.length;
  const active = items[safeIndex] ?? items[0];
  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + items.length) % items.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || items.length < 2) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    step(delta < 0 ? 1 : -1);
  };

  return (
    <div
      className="rounded-[var(--radius)] border px-4 py-6 sm:px-8 sm:py-8"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elev)" }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative mx-auto flex h-[230px] w-full max-w-4xl items-center justify-center overflow-hidden sm:h-[290px]"
        style={{ perspective: "1100px" }}
      >
        {items.map((item, idx) => {
          let offset = idx - safeIndex;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;

          const translateX = offset * 155;
          const translateZ = -abs * 130;
          const rotateY = reducedMotion ? 0 : -offset * 24;
          const scale = isCenter ? 1 : abs === 1 ? 0.78 : 0.6;
          const opacity = !isVisible ? 0 : isCenter ? 1 : abs === 1 ? 0.56 : 0.22;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (isCenter ? onZoom(item) : setActiveIndex(idx))}
              aria-label={isCenter ? `${labels.zoom[locale]} : ${item.title}` : `${item.title} (${item.issuer})`}
              aria-pressed={isCenter}
              className="absolute flex aspect-[16/10] w-[78%] max-w-[360px] cursor-pointer items-center justify-center overflow-hidden rounded-[var(--radius)] border p-2 sm:w-[60%] sm:p-2.5"
              style={{
                backgroundColor: item.image && !item.isBadgeImage ? "#f5f4f0" : "var(--surface)",
                borderColor: isCenter ? "var(--accent)" : "var(--border)",
                boxShadow: isCenter
                  ? "0 20px 50px rgb(0 0 0 / 0.55), 0 0 0 1px rgb(217 154 78 / 0.25)"
                  : "0 10px 24px rgb(0 0 0 / 0.3)",
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 20 - abs,
                pointerEvents: isVisible ? "auto" : "none",
                transition: reducedMotion
                  ? "none"
                  : "transform 0.65s var(--ease), opacity 0.65s var(--ease), border-color 0.2s var(--ease)",
              }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  width={640}
                  height={400}
                  className="h-full w-full rounded-[6px] object-contain"
                />
              ) : (
                <span className="font-mono text-sm font-semibold" style={{ color: "var(--accent)" }}>
                  {item.issuer}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {active ? (
        <div
          className="mx-auto mt-6 max-w-2xl border-t pt-5"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[0.8125rem]" style={{ color: "var(--accent)" }}>
              {active.issuer}
            </p>
            <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
              {formatDate(active.date, locale)}
              {active.expires ? ` (${labels.expires[locale]} ${formatDate(active.expires, locale)})` : ""}
            </p>
          </div>

          <h4 className="mt-2 text-xl font-semibold tracking-tight">{active.title}</h4>
          <p className="mt-2 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {active.description[locale]}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-4 font-mono text-xs transition-colors"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                      color: "var(--text)",
                    }}
                  >
                    {labels.prev[locale]}
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-4 font-mono text-xs transition-colors"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                      color: "var(--text)",
                    }}
                  >
                    {labels.next[locale]}
                  </button>
                  <span className="ml-2 font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                    {safeIndex + 1} / {items.length}
                  </span>
                </>
              ) : null}
            </div>

            {active.verifyUrl ? (
              <a
                href={active.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-xs whitespace-nowrap underline-offset-4 hover:underline"
                style={{ color: "var(--accent)" }}
              >
                {labels.verify[locale]}
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Three-phase tornado funnel: badges are injected at the tip, spin up the cone, then eject to present. */
function BadgesVortex({
  items,
  locale,
  reducedMotion,
  onZoom,
}: {
  items: Credential[];
  locale: "fr" | "en";
  reducedMotion: boolean;
  onZoom: (item: Credential) => void;
}) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [cycle, setCycle] = useState(0); // 0..1 progress of current badge: inject -> spin -> eject

  useEffect(() => {
    setFeaturedIndex(0);
    setCycle(0);
  }, [items.length]);

  useEffect(() => {
    if (reducedMotion || items.length === 0) return;
    let rafId = 0;
    let lastTime = performance.now();
    const cycleDuration = 4.6; // seconds per inject -> spin -> eject -> present

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      setCycle((prev) => {
        const next = prev + dt / cycleDuration;
        if (next >= 1) {
          setFeaturedIndex((idx) => (idx + 1) % items.length);
          return next - 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, items.length]);

  if (items.length === 0) {
    return (
      <p className="py-8 text-sm" style={{ color: "var(--text-muted)" }}>
        {labels.empty[locale]}
      </p>
    );
  }

  const safeIndex = featuredIndex % items.length;
  const active = items[safeIndex] ?? items[0];

  const handleSelect = (idx: number) => {
    const chosen = items[idx];
    setFeaturedIndex(idx);
    setCycle(0.76);
    if (chosen) {
      onZoom(chosen);
    }
  };

  const handleStep = (delta: number) => {
    setFeaturedIndex((prev) => (prev + delta + items.length) % items.length);
    setCycle(0);
  };

  // Compute the active badge's tornado trajectory: inject -> spin upward -> eject to front center
  let heroX = 50;
  let heroY = 46;
  let heroScale = 1.35;
  let heroOpacity = 1;
  let heroRotate = 0;

  if (!reducedMotion) {
    if (cycle < 0.18) {
      const p = cycle / 0.18;
      heroX = 50 + Math.sin(p * Math.PI * 2) * 4;
      heroY = 92 - p * 14;
      heroScale = 0.25 + p * 0.25;
      heroOpacity = p;
      heroRotate = -20 * (1 - p);
    } else if (cycle < 0.56) {
      const p = (cycle - 0.18) / 0.38;
      const theta = p * Math.PI * 5.2;
      const radius = 6 + p * 22;
      heroX = 50 + Math.cos(theta) * radius;
      heroY = 78 - p * 46;
      heroScale = 0.5 + p * 0.42;
      heroOpacity = 0.72 + Math.sin(theta) * 0.22;
      heroRotate = Math.cos(theta) * 14;
    } else if (cycle < 0.7) {
      const p = (cycle - 0.56) / 0.14;
      const eased = 1 - Math.pow(1 - p, 3);
      heroX = 50 + Math.cos(5.2 * Math.PI) * 28 * (1 - eased);
      heroY = 32 + eased * 12;
      heroScale = 0.92 + eased * 0.52;
      heroOpacity = 1;
      heroRotate = 0;
    } else {
      heroX = 50;
      heroY = 44;
      heroScale = 1.44;
      heroOpacity = 1;
      heroRotate = 0;
    }
  }

  const funnelRings = [
    { cy: 62, rx: 148, ry: 22, opacity: 0.32 },
    { cy: 102, rx: 118, ry: 18, opacity: 0.26 },
    { cy: 144, rx: 90, ry: 14, opacity: 0.22 },
    { cy: 188, rx: 64, ry: 10, opacity: 0.18 },
    { cy: 230, rx: 40, ry: 7, opacity: 0.16 },
    { cy: 266, rx: 20, ry: 4, opacity: 0.14 },
  ];

  return (
    <div
      className="rounded-[var(--radius)] border px-4 py-6 sm:px-8 sm:py-8"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
    >
      {reducedMotion ? (
        <div className="flex flex-wrap items-center justify-center gap-5 py-4">
          {items.map((item, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className="flex h-16 w-16 cursor-pointer items-center justify-center p-1 transition-transform hover:scale-110 sm:h-20 sm:w-20"
                style={{
                  outline: isSelected ? "2px solid var(--accent)" : "none",
                  outlineOffset: "4px",
                }}
                aria-label={`${item.title} (${item.issuer})`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    width={96}
                    height={96}
                    className={
                      item.isBadgeImage
                        ? "h-full w-full object-contain"
                        : "h-12 w-full rounded-[6px] object-cover"
                    }
                  />
                ) : (
                  <span className="font-mono text-xs">{item.issuer}</span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="relative mx-auto h-[290px] w-full max-w-2xl overflow-hidden sm:h-[320px]">
          {/* Tornado funnel SVG */}
          <svg
            viewBox="0 0 400 300"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="tornado-cone" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d99a4e" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#d99a4e" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M 52 62 Q 112 165 182 272 L 218 272 Q 288 165 348 62 Z"
              fill="url(#tornado-cone)"
            />
            {funnelRings.map((ring, idx) => (
              <ellipse
                key={idx}
                cx="200"
                cy={ring.cy}
                rx={ring.rx}
                ry={ring.ry}
                fill="none"
                stroke="#d99a4e"
                strokeOpacity={ring.opacity}
                strokeWidth="1.2"
                strokeDasharray={idx % 2 === 0 ? "18 10" : "10 14"}
                strokeDashoffset={-((cycle * 220 + idx * 35) % 240)}
              />
            ))}
          </svg>

          {/* Ambient swirling badges inside the cone */}
          {items.map((item, idx) => {
            if (idx === safeIndex) return null;
            const rank = (idx - safeIndex + items.length) % items.length;
            const heightRatio = rank / Math.max(1, items.length - 1); // 0 bottom -> 1 top
            const swirlAngle = cycle * Math.PI * 2.4 + idx * 1.45;
            const coneRadius = 8 + heightRatio * 24;
            const xPct = 50 + Math.cos(swirlAngle) * coneRadius;
            const yPct = 82 - heightRatio * 52;
            const depth = (Math.sin(swirlAngle) + 1) / 2;
            const scale = 0.42 + heightRatio * 0.24 + depth * 0.14;
            const opacity = 0.34 + depth * 0.42;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`${item.title} (${item.issuer})`}
                className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center sm:h-14 sm:w-14"
                style={{
                  left: `${xPct.toFixed(2)}%`,
                  top: `${yPct.toFixed(2)}%`,
                  transform: `translate(-50%, -50%) scale(${scale.toFixed(3)})`,
                  opacity,
                  zIndex: Math.round(depth * 20),
                }}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    width={64}
                    height={64}
                    className={
                      item.isBadgeImage
                        ? "h-full w-full object-contain"
                        : "h-9 w-full rounded-[5px] border object-cover"
                    }
                    style={item.isBadgeImage ? undefined : { borderColor: "rgb(255 255 255 / 0.2)" }}
                  />
                ) : (
                  <span className="font-mono text-xs">{item.issuer}</span>
                )}
              </button>
            );
          })}

          {/* Ejected active badge (click to zoom, same as Certifications) */}
          {active ? (
            <button
              key={`hero-${active.id}`}
              type="button"
              onClick={() => onZoom(active)}
              aria-label={`${labels.zoom[locale]} : ${active.title}`}
              className="absolute flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center sm:h-24 sm:w-24"
              style={{
                left: `${heroX.toFixed(2)}%`,
                top: `${heroY.toFixed(2)}%`,
                transform: `translate(-50%, -50%) scale(${heroScale.toFixed(3)}) rotate(${heroRotate.toFixed(1)}deg)`,
                opacity: heroOpacity,
                zIndex: 45,
                filter: "drop-shadow(0 10px 26px rgb(217 154 78 / 0.45))",
              }}
            >
              {active.image ? (
                <img
                  src={active.image}
                  alt={active.title}
                  width={128}
                  height={128}
                  className={
                    active.isBadgeImage
                      ? "h-full w-full object-contain"
                      : "h-14 w-full rounded-[6px] border-2 object-cover sm:h-16"
                  }
                  style={active.isBadgeImage ? undefined : { borderColor: "var(--accent)" }}
                />
              ) : (
                <span className="font-mono text-xs">{active.issuer}</span>
              )}
            </button>
          ) : null}
        </div>
      )}

      {active ? (
        <div
          className="mx-auto mt-5 max-w-2xl border-t pt-5"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[0.8125rem]" style={{ color: "var(--accent)" }}>
              {active.issuer}
            </p>
            <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
              {formatDate(active.date, locale)}
            </p>
          </div>

          <h4 className="mt-1.5 text-lg font-semibold leading-snug">{active.title}</h4>
          <p className="mt-2 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {active.description[locale]}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-4 font-mono text-xs"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-elev)",
                      color: "var(--text)",
                    }}
                  >
                    {labels.prev[locale]}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="min-h-11 cursor-pointer rounded-[var(--radius)] border px-4 font-mono text-xs"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-elev)",
                      color: "var(--text)",
                    }}
                  >
                    {labels.next[locale]}
                  </button>
                </>
              ) : null}
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                {safeIndex + 1} / {items.length}
              </span>
            </div>

            {active.verifyUrl ? (
              <a
                href={active.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 font-mono text-xs whitespace-nowrap underline-offset-4 hover:underline"
                style={{ color: "var(--accent)" }}
              >
                {labels.verify[locale]}
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** DOM credentials showcase combining a front-facing certification ring and a badge vortex. */
export function CredentialsSection() {
  const locale = usePortfolioStore((s) => s.locale);
  const reducedMotion = useReducedMotion();
  const [topic, setTopic] = useState<CredentialTopic | "all">("all");
  const [zoomed, setZoomed] = useState<Credential | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  const filterByTopic = (list: Credential[]) =>
    topic === "all" ? list : list.filter((item) => item.topic === topic);

  const certs = filterByTopic(credentials.filter((item) => item.kind === "certification"));
  const badges = filterByTopic(credentials.filter((item) => item.kind === "training"));

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8"
    >
      {/* Physical server rack cabinet framing certifications & badges */}
      <div
        className="overflow-hidden rounded-[18px] border-2"
        style={{
          borderColor: "rgb(255 255 255 / 0.16)",
          backgroundColor: "#141412",
          boxShadow: "0 24px 60px rgb(0 0 0 / 0.58), inset 0 1px 0 rgb(255 255 255 / 0.08)",
        }}
      >
        {/* Bolted rack top bezel */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 font-mono text-xs sm:px-6"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "#1d1c19",
            color: "var(--text-muted)",
          }}
          aria-hidden="true"
        >
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border" style={{ borderColor: "rgb(255 255 255 / 0.35)" }} />
            <span>RACK-04 / SECURITY VAULT</span>
          </span>
          <span className="flex items-center gap-3">
            <span style={{ color: "var(--accent)" }}>KEY: VERIFIED</span>
            <span className="hidden gap-1 sm:flex">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-3 w-1 rounded-sm" style={{ backgroundColor: "rgb(255 255 255 / 0.14)" }} />
              ))}
            </span>
          </span>
        </div>

        {/* Rack interior with left/right mounting hole rails */}
        <div className="relative px-4 py-6 sm:px-10 sm:py-8">
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-0 hidden w-4 flex-col items-center justify-around border-r py-4 sm:flex"
            style={{ borderColor: "rgb(255 255 255 / 0.08)", backgroundColor: "#191815" }}
            aria-hidden="true"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-[2px] border" style={{ borderColor: "rgb(255 255 255 / 0.16)" }} />
            ))}
          </div>
          <div
            className="pointer-events-none absolute top-0 right-0 bottom-0 hidden w-4 flex-col items-center justify-around border-l py-4 sm:flex"
            style={{ borderColor: "rgb(255 255 255 / 0.08)", backgroundColor: "#191815" }}
            aria-hidden="true"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-[2px] border" style={{ borderColor: "rgb(255 255 255 / 0.16)" }} />
            ))}
          </div>

          <SectionHeading
            index="04"
            title={labels.title[locale]}
            subtitle={labels.subtitle[locale]}
          />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
          <div className="flex flex-wrap gap-2">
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

        <div className="space-y-12">
          <div>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight">
                {credentialKindLabels.certification[locale]}
              </h3>
              <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>
                {labels.certNote[locale]} ({certs.length})
              </span>
            </div>
            <CertificationsRing
              items={certs}
              locale={locale}
              reducedMotion={reducedMotion}
              onZoom={setZoomed}
            />
          </div>

          <div>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight">
                {credentialKindLabels.training[locale]}
              </h3>
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                {labels.trainingNote[locale]} ({badges.length})
              </span>
            </div>
            <BadgesVortex
              items={badges}
              locale={locale}
              reducedMotion={reducedMotion}
              onZoom={setZoomed}
            />
          </div>
        </div>
        </div>

        {/* Bottom vented rack bezel */}
        <div
          className="flex h-6 items-center justify-center gap-1.5 border-t"
          style={{ borderColor: "var(--border)", backgroundColor: "#191815" }}
          aria-hidden="true"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="h-1 w-3 rounded-full"
              style={{ backgroundColor: "rgb(255 255 255 / 0.1)" }}
            />
          ))}
        </div>
      </div>

      {zoomed ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          style={{ backgroundColor: "rgb(0 0 0 / 0.82)", backdropFilter: "blur(6px)" }}
          onClick={() => setZoomed(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-zoom-title"
            className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-[var(--radius)] border p-4 sm:p-6"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 id="cert-zoom-title" className="text-lg font-semibold leading-snug sm:text-xl">
                  {zoomed.title}
                </h3>
                <p className="mt-1 font-mono text-xs" style={{ color: "var(--accent)" }}>
                  {zoomed.issuer}, {formatDate(zoomed.date, locale)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(null)}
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

            {zoomed.image ? (
              <div
                className="overflow-hidden rounded-[var(--radius)] border p-2"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: zoomed.isBadgeImage ? "var(--bg)" : "#f5f4f0",
                }}
              >
                <img
                  src={zoomed.image}
                  alt={zoomed.title}
                  className="mx-auto max-h-[68dvh] w-auto rounded-[6px] object-contain"
                />
              </div>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <span style={{ color: "var(--text-muted)" }}>
                {zoomed.credentialId ? `${labels.id[locale]}: ${zoomed.credentialId}` : ""}
              </span>
              {zoomed.verifyUrl ? (
                <a
                  href={zoomed.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  {labels.verify[locale]}
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
