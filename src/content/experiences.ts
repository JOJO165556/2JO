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
        fr: "Ajout d'endpoints API et implémentation des interfaces correspondantes.",
        en: "Added API endpoints and implemented the matching user interfaces.",
      },
      {
        fr: "Maintenance de fonctionnalités web et suivi des livraisons en environnement de production.",
        en: "Maintained web features and followed up on production releases.",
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
        fr: "Intégration d'une API : réalisation des interfaces, liaison aux endpoints et logique métier associée.",
        en: "API integration: built interfaces, wired endpoints, and implemented the supporting logic.",
      },
      {
        fr: "Découverte des pratiques de développement en entreprise et du cycle de vie d'une application en production.",
        en: "Gained hands-on exposure to company software workflows and production application lifecycles.",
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
      fr: "Bases en logique, algèbre et analyse.",
      en: "Foundations in logic, algebra, and analysis.",
    },
    inCv: true,
  },
];
