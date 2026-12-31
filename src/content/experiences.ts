import type { Education, Experience } from "./schema";

export const experiences: Experience[] = [
  {
    id: "contract-junior-web-dev",
    org: {
      fr: "KAUZA",
      en: "KAUZA",
    },
    role: {
      fr: "Développeur web junior (contractuel)",
      en: "Junior Web Developer (Contract)",
    },
    location: {
      fr: "Lomé, Togo",
      en: "Lomé, Togo",
    },
    start: "2026-09",
    bullets: [
      {
        fr: "Développement et maintenance de fonctionnalités web côté backend et intégration API.",
        en: "Developing and maintaining backend web features and API integrations.",
      },
      {
        fr: "Contribution à la stabilité applicative et au suivi des livraisons en environnement de production.",
        en: "Contributing to application stability and release follow-up in production environments.",
      },
    ],
    inCv: true,
  },
  {
    id: "kauza-internship",
    org: {
      fr: "KAUZA",
      en: "KAUZA",
    },
    role: {
      fr: "Stagiaire développeur",
      en: "Software Developer Intern",
    },
    location: {
      fr: "Lomé, Togo",
      en: "Lomé, Togo",
    },
    start: "2026-06-22",
    end: "2026-08-22",
    bullets: [
      {
        fr: "Immersion dans les pratiques de développement en entreprise et découverte du cycle de vie d'applications en production.",
        en: "Hands-on immersion in company software engineering practices and production application lifecycles.",
      },
      {
        fr: "Participation à l'évolution de services existants, à la résolution de bugs et aux tests avant mise en ligne.",
        en: "Contributed to existing services, bug fixes, and pre-release testing.",
      },
    ],
    inCv: true,
  },
];

export const education: Education[] = [
  {
    id: "iai-togo",
    school: "IAI-Togo",
    degree: {
      fr: "Licence en Génie Logiciel et Systèmes d'Information (GLSI)",
      en: "Bachelor in Software Engineering and Information Systems (GLSI)",
    },
    location: {
      fr: "Lomé, Togo",
      en: "Lomé, Togo",
    },
    start: "2024",
    details: {
      fr: "Spécialisation progressive en développement backend, bases de données relationnelles et architecture logicielle.",
      en: "Focused on backend development, relational databases, and software architecture.",
    },
    inCv: true,
  },
  {
    id: "ul-fds",
    school: "Université de Lomé (FDS)",
    degree: {
      fr: "Première année de Mathématiques",
      en: "First Year in Mathematics",
    },
    location: {
      fr: "Lomé, Togo",
      en: "Lomé, Togo",
    },
    start: "2023",
    end: "2024",
    details: {
      fr: "Bases en logique, analyse et modélisation mathématique.",
      en: "Foundations in logic, analysis, and mathematical modeling.",
    },
    inCv: true,
  },
];
