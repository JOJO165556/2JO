/**
 * Localised text. Both French and English are required so the TypeScript
 * compiler catches any missing translation immediately.
 */
export interface L10n {
  fr: string;
  en: string;
}

export type Locale = "fr" | "en";

export type StackCategory =
  | "language"
  | "backend"
  | "database"
  | "frontend"
  | "devops"
  | "architecture";

export interface StackItem<K extends string = string> {
  key: K;
  label: string;
  category: StackCategory;
  /** Optional SVG logo path under /stack/. */
  icon?: string;
  /** Shows the item in the 3D logo drop column. */
  featuredInWorld: boolean;
  /** Includes the item in the CV skills section. */
  inCv: boolean;
}

/**
 * A project shown in the Projects section and optionally in the generated CV.
 */
export interface Project<StackKey extends string = string> {
  id: string;
  title: L10n;
  summary: L10n;
  objective: L10n;
  contribution: L10n;
  role: L10n;
  /** Optional measurable or concrete outcome grounded in the repository. */
  result?: L10n;
  /** Keys referencing stack.ts rather than free-form strings. */
  stack: StackKey[];
  /** Relative paths to 1 to 3 optimised captures under /projects/<id>/. */
  images: string[];
  /** Optional local demo video path under /projects/<id>/. */
  demoVideo?: string;
  /** 0-based indices of captures to frame inside a minimal mobile device bezel. */
  mobileImages?: number[];
  /** Draw.io SVG diagram path used when no screenshot is available. */
  architectureSvg?: string;
  /** Public repository URL only. Private repos omit this field. */
  repoUrl?: string;
  /** Live deployment URL when available. */
  liveUrl?: string;
  /** Marks projects shown first before expanding the full list. */
  featured?: boolean;
  /** Optional open-source license identifier (e.g. "MIT"). */
  license?: string;
  /** Marks projects with no live link and displays an honest offline badge. */
  offlineDemo: boolean;
  /** Marks private repositories so the UI explains why code is not linked. */
  isPrivate?: boolean;
  /** Includes the project in the generated A4 CV. */
  inCv: boolean;
  /** Key backend and architecture decisions. */
  decisions: L10n[];
}

/** Professional experience (job or internship). */
export interface Experience {
  id: string;
  org: L10n;
  role: L10n;
  location: L10n;
  /** ISO date or month: "2026-06-22" or "2026-09". */
  start: string;
  /** Undefined when the role is ongoing. */
  end?: string;
  bullets: L10n[];
  inCv: boolean;
}

/** Academic education entry. */
export interface Education {
  id: string;
  school: string;
  degree: L10n;
  location: L10n;
  start: string;
  end?: string;
  details?: L10n;
  inCv: boolean;
}

export interface WorkingPrinciple {
  id: string;
  title: L10n;
  description: L10n;
  evidenceProjectId: string;
  evidenceLabel: L10n;
}

export interface HeroAdr {
  id: string;
  code: string;
  title: L10n;
  context: L10n;
  tradeoff: L10n;
  projectId: string;
  projectLabel: L10n;
}

export interface ProfileContent {
  fullName: string;
  roleTitle: L10n;
  motto: L10n;
  tagline: L10n;
  location: L10n;
  drivingLicense?: L10n;
  availability: L10n;
  heroAdrs: HeroAdr[];
  introTerminalLines: L10n[];
  journey: L10n[];
  goals: L10n[];
  principles: WorkingPrinciple[];
}

export interface LinksContent {
  portfolioUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  credlyUrl: string;
  unodcVerificationUrl: string;
  /** Stored in parts and assembled on click to reduce basic scraping. */
  emailParts: {
    user: string;
    domain: string;
  };
  emailSubject: L10n;
  whatsappNumber: string;
  whatsappMessage: L10n;
  cvPdf: {
    fr: string;
    en: string;
  };
}
