import { create } from "zustand";
import type { Locale } from "../content";

export type QualityTier = "low" | "mid" | "high";
export type Theme = "dark" | "light";

function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch {
    return "dark";
  }
}

function writeStoredTheme(theme: Theme): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("theme", theme);
  } catch {
    // Ignore storage errors (private browsing, blocked storage, quota exceeded)
  }
}

function readIntroSkipped(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem("introSkipped") === "1";
  } catch {
    return false;
  }
}

function writeIntroSkipped(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem("introSkipped", "1");
  } catch {
    // Ignore storage errors (private browsing, blocked storage, quota exceeded)
  }
}

interface PortfolioState {
  locale: Locale;
  theme: Theme;
  activeSection: string;
  introSkipped: boolean;
  qualityTier: QualityTier;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setActiveSection: (section: string) => void;
  skipIntro: () => void;
  setQualityTier: (tier: QualityTier) => void;
}

/** Central UI and navigation state shared by HTML sections and the lazy 3D layer. */
export const usePortfolioStore = create<PortfolioState>((set) => ({
  locale: "fr",
  theme: readStoredTheme(),
  activeSection: "intro",
  introSkipped: readIntroSkipped(),
  qualityTier: "mid",
  setLocale: (locale) => set({ locale }),
  toggleLocale: () => set((state) => ({ locale: state.locale === "fr" ? "en" : "fr" })),
  setTheme: (theme) => {
    writeStoredTheme(theme);
    set({ theme });
  },
  toggleTheme: () =>
    set((state) => {
      const next: Theme = state.theme === "dark" ? "light" : "dark";
      writeStoredTheme(next);
      return { theme: next };
    }),
  setActiveSection: (activeSection) => set({ activeSection }),
  skipIntro: () => {
    writeIntroSkipped();
    set({ introSkipped: true });
  },
  setQualityTier: (qualityTier) => set({ qualityTier }),
}));
