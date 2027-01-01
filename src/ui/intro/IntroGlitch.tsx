import { useEffect, useState } from "react";
import type { L10n } from "../../content";
import { useReducedMotion } from "../../perf/useReducedMotion";
import { usePortfolioStore } from "../../state/usePortfolioStore";

const introCopy: Record<"skip" | "error500" | "error429" | "ready201", L10n> = {
  skip: { fr: "Passer", en: "Skip" },
  error500: {
    fr: "Erreur serveur lors de l'initialisation.",
    en: "Server error during initialization.",
  },
  error429: {
    fr: "Service temporairement surchargé, nouvelle tentative...",
    en: "Service temporarily overloaded, retrying...",
  },
  ready201: {
    fr: "Environnement créé. Bienvenue.",
    en: "Environment created. Welcome.",
  },
};

type Phase = "500" | "429" | "201" | "done";

/** Monochrome HTTP POST bootstrap glitch intro (500 -> 429 -> 201) with Skip button. */
export function IntroGlitch() {
  const locale = usePortfolioStore((s) => s.locale);
  const introSkipped = usePortfolioStore((s) => s.introSkipped);
  const skipIntro = usePortfolioStore((s) => s.skipIntro);
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(() =>
    introSkipped || reducedMotion ? "done" : "500",
  );

  useEffect(() => {
    if (introSkipped || reducedMotion) {
      setPhase("done");
      return;
    }

    const t1 = window.setTimeout(() => setPhase("429"), 1350);
    const t2 = window.setTimeout(() => setPhase("201"), 2750);
    const t3 = window.setTimeout(() => {
      setPhase("done");
      skipIntro();
    }, 4100);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [introSkipped, reducedMotion, skipIntro]);

  if (phase === "done" || introSkipped || reducedMotion) return null;

  const isError = phase === "500" || phase === "429";
  const statusLine =
    phase === "500"
      ? "500 Internal Server Error"
      : phase === "429"
        ? "429 Too Many Requests"
        : "201 Created";
  const note =
    phase === "500"
      ? introCopy.error500[locale]
      : phase === "429"
        ? introCopy.error429[locale]
        : introCopy.ready201[locale];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 font-mono"
      style={{
        backgroundColor: isError ? "#0c0c0b" : "#111110",
        color: isError ? "#e6e4df" : "#d99a4e",
        filter: phase === "500" ? "grayscale(1) contrast(1.18)" : "none",
      }}
    >
      <div
        className="w-full max-w-md rounded-[var(--radius)] border p-6"
        style={{
          borderColor: isError ? "rgb(255 255 255 / 0.28)" : "#d99a4e",
          backgroundColor: "#161513",
          boxShadow: "0 20px 60px rgb(0 0 0 / 0.72)",
        }}
      >
        <p className="text-xs" style={{ color: "#a19e95" }}>
          $ POST /portfolio HTTP/1.1
        </p>

        <p
          className="mt-4 text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-tight"
          style={{
            color: isError ? "#f2f1ed" : "#d99a4e",
            textShadow:
              phase === "500"
                ? "2px 0 rgb(255 255 255 / 0.35), -2px 0 rgb(255 255 255 / 0.16)"
                : "none",
          }}
        >
          {statusLine}
        </p>

        <p className="mt-2 text-xs leading-relaxed" style={{ color: "#a19e95" }}>
          {note}
        </p>

        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full transition-all"
            style={{
              width: phase === "500" ? "30%" : phase === "429" ? "66%" : "100%",
              backgroundColor: isError ? "#e6e4df" : "#d99a4e",
              transitionDuration: "0.55s",
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setPhase("done");
          skipIntro();
        }}
        className="mt-6 min-h-11 cursor-pointer rounded-[var(--radius)] border px-5 text-xs tracking-wider uppercase"
        style={{
          borderColor: "rgb(255 255 255 / 0.25)",
          backgroundColor: "#191917",
          color: "#eceae4",
        }}
      >
        {introCopy.skip[locale]}
      </button>
    </div>
  );
}
