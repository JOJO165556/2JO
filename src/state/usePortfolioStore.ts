import { create } from "zustand";
import type { Locale } from "../content";

export type QualityTier = "low" | "mid" | "high";

interface PortfolioState {
  locale: Locale;
  activeSection: string;
  introSkipped: boolean;
  qualityTier: QualityTier;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setActiveSection: (section: string) => void;
  skipIntro: () => void;
  setQualityTier: (tier: QualityTier) => void;
}

/** Central UI and navigation state shared by HTML sections and the lazy 3D layer. */
export const usePortfolioStore = create<PortfolioState>((set) => ({
  locale: "fr",
  activeSection: "intro",
  introSkipped: false,
  qualityTier: "mid",
  setLocale: (locale) => set({ locale }),
  toggleLocale: () => set((state) => ({ locale: state.locale === "fr" ? "en" : "fr" })),
  setActiveSection: (activeSection) => set({ activeSection }),
  skipIntro: () => set({ introSkipped: true }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
}));
