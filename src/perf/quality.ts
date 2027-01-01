import type { QualityTier } from "../state/usePortfolioStore";

/** Detects whether the current browser can create a WebGL context. */
export function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

/** Picks a conservative initial quality tier without heavy external probing. */
export function detectInitialQualityTier(): QualityTier {
  if (typeof window === "undefined") return "mid";
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (isCoarse || cores <= 4) return "low";
  if (cores >= 8) return "high";
  return "mid";
}

/** Particle budget for data streams per quality tier. */
export function getDataParticleCount(tier: QualityTier): number {
  if (tier === "high") return 140;
  if (tier === "mid") return 80;
  return 36;
}
