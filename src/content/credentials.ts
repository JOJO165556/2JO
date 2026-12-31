import type { L10n } from "./schema";

/**
 * Entry nature: "certification" means validated by an exam or graded
 * assessment; "training" means a completed course with a badge or certificate.
 * The two categories are never mixed.
 */
export type CredentialKind = "certification" | "training";

/** Topic filter used inside the credentials gallery. */
export type CredentialTopic = "dev-data" | "cloud-infra" | "security-network" | "other";

export interface Credential {
  id: string;
  /** Official credential title, kept untranslated. */
  title: string;
  issuer: string;
  kind: CredentialKind;
  topic: CredentialTopic;
  /** ISO date or month: "2026-12-25" or "2026-07". */
  date: string;
  /** Copied strictly from the issuer certificate PDF. */
  expires?: string;
  /** Official certificate or validation number when printed on the certificate. */
  credentialId?: string;
  /** Official verification URL when confirmed. */
  verifyUrl?: string;
  description: L10n;
  /** The 4 highlighted certifications shown before expanding the rest. */
  featured: boolean;
  inCv: boolean;
}

export const credentialKindLabels: Record<CredentialKind, L10n> = {
  certification: { fr: "Certifications", en: "Certifications" },
  training: { fr: "Formations et badges", en: "Courses and badges" },
};

export const credentialTopicLabels: Record<CredentialTopic, L10n> = {
  "dev-data": { fr: "Développement et bases", en: "Development and databases" },
  "cloud-infra": { fr: "Cloud et infrastructure", en: "Cloud and infrastructure" },
  "security-network": { fr: "Sécurité et réseau", en: "Security and networking" },
  other: { fr: "Autres parcours", en: "Other courses" },
};

const CREDLY_PROFILE = "https://www.credly.com/users/josue-hounkpati";
const UNODC_CERTS = "https://elearningunodc.org/admin/tool/certificate/index.php?code=4307239404YH";
const FORTINET_VERIFY = "https://training.fortinet.com/admin/tool/certificate/index.php";

export const credentials: Credential[] = [
  // Certifications (exam or graded evaluation)
  {
    id: "neo4j-pro",
    title: "Neo4j Certified Professional",
    issuer: "Neo4j",
    kind: "certification",
    topic: "dev-data",
    date: "2026-12-25",
    credentialId: "75292d4e-2c49-4f2f-a347-e9517140ea43",
    description: {
      fr: "Modélisation de graphes, requêtes Cypher et import de données.",
      en: "Graph modeling, Cypher queries, and data import.",
    },
    featured: true,
    inCv: true,
  },
  {
    id: "oci-foundations",
    title: "OCI Certified Foundations Associate",
    issuer: "Oracle",
    kind: "certification",
    topic: "cloud-infra",
    date: "2026-12-23",
    expires: "2028-12-23",
    credentialId: "103596925OCI26FNDCFA",
    description: {
      fr: "Fondamentaux des services cloud Oracle Cloud Infrastructure.",
      en: "Core concepts and services of Oracle Cloud Infrastructure.",
    },
    featured: true,
    inCv: true,
  },
  {
    id: "fcc-relational-db",
    title: "Relational Database Certification",
    issuer: "freeCodeCamp",
    kind: "certification",
    topic: "dev-data",
    date: "2026-07",
    description: {
      fr: "Bases relationnelles PostgreSQL, SQL et scripts Bash.",
      en: "PostgreSQL relational databases, SQL, and Bash scripting.",
    },
    featured: true,
    inCv: true,
  },
  {
    id: "hr-sql-intermediate",
    title: "SQL (Intermediate) Certificate",
    issuer: "HackerRank",
    kind: "certification",
    topic: "dev-data",
    date: "2026-07",
    credentialId: "53b943219e43",
    verifyUrl: "https://www.hackerrank.com/certificates/iframe/53b943219e43",
    description: {
      fr: "Jointures, agrégations et sous-requêtes SQL de niveau intermédiaire.",
      en: "Intermediate SQL joins, aggregations, and subqueries.",
    },
    featured: true,
    inCv: true,
  },
  {
    id: "fortinet-nse-1",
    title: "Fortinet NSE 1 Certified in Cybersecurity",
    issuer: "Fortinet",
    kind: "certification",
    topic: "security-network",
    date: "2026-12-28",
    expires: "2028-12-28",
    credentialId: "1120995672YJ",
    verifyUrl: FORTINET_VERIFY,
    description: {
      fr: "Paysage des menaces et principes de base en cybersécurité.",
      en: "Threat landscape and foundational cybersecurity concepts.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "fcc-frontend-libs",
    title: "Front-End Development Libraries Certification",
    issuer: "freeCodeCamp",
    kind: "certification",
    topic: "dev-data",
    date: "2026-07",
    description: {
      fr: "Bibliothèques d'interface côté client (React et gestion d'état).",
      en: "Client-side interface libraries including React and state management.",
    },
    featured: false,
    inCv: false,
  },

  // Trainings and badges (courses completed)
  {
    id: "fortinet-cloud-cyber",
    title: "Cybersecurity and Cloud Fundamentals 1.0",
    issuer: "Fortinet",
    kind: "training",
    topic: "security-network",
    date: "2026-12-28",
    credentialId: "3876803470YJ",
    verifyUrl: FORTINET_VERIFY,
    description: {
      fr: "Fondamentaux de la cybersécurité appliquée aux environnements cloud.",
      en: "Fundamentals of cybersecurity applied to cloud environments.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "aws-agentic-ai",
    title: "Introduction to Agentic AI on AWS",
    issuer: "AWS",
    kind: "training",
    topic: "cloud-infra",
    date: "2026-12-18",
    description: {
      fr: "Introduction aux architectures d'agents IA sur AWS.",
      en: "Introduction to agentic AI architectures on AWS.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "neo4j-graphacademy",
    title: "Neo4j GraphAcademy (6 courses)",
    issuer: "Neo4j",
    kind: "training",
    topic: "dev-data",
    date: "2026-12-25",
    description: {
      fr: "Six cours validés : Neo4j Fundamentals, Cypher Fundamentals, Graph Data Modeling, Importing Data, Using Neo4j with Python, Neo4j et GenerativeAI Fundamentals.",
      en: "Six completed courses: Neo4j Fundamentals, Cypher Fundamentals, Graph Data Modeling, Importing Data, Using Neo4j with Python, and Neo4j and GenerativeAI Fundamentals.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "aws-cloud-quest",
    title: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "AWS",
    kind: "training",
    topic: "cloud-infra",
    date: "2026-10",
    verifyUrl: CREDLY_PROFILE,
    description: {
      fr: "Mise en pratique guidée des services cloud essentiels AWS.",
      en: "Hands-on practice across core AWS cloud services.",
    },
    featured: false,
    inCv: true,
  },
  {
    id: "afd-rentabilite",
    title: "Analyser la rentabilité financière d'un projet de développement",
    issuer: "AFD",
    kind: "training",
    topic: "other",
    date: "2026-09-17",
    credentialId: "9803147077YH",
    description: {
      fr: "Évaluation financière et viabilité d'un projet de développement.",
      en: "Financial appraisal and viability of development projects.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "unodc-cybercrime",
    title: "Cybercriminalité",
    issuer: "UNODC",
    kind: "training",
    topic: "security-network",
    date: "2026-07-14",
    credentialId: "4307239404YH",
    verifyUrl: UNODC_CERTS,
    description: {
      fr: "Module de sensibilisation aux enjeux juridiques et techniques de la cybercriminalité.",
      en: "Module covering legal and technical aspects of cybercrime.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "cisco-python-1",
    title: "Python Essentials 1",
    issuer: "Cisco",
    kind: "training",
    topic: "dev-data",
    date: "2026-04",
    verifyUrl: CREDLY_PROFILE,
    description: {
      fr: "Bases de la programmation Python et structures de données fondamentales.",
      en: "Python programming fundamentals and core data structures.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "cisco-python-2",
    title: "Python Essentials 2",
    issuer: "Cisco",
    kind: "training",
    topic: "dev-data",
    date: "2026-04",
    verifyUrl: CREDLY_PROFILE,
    description: {
      fr: "Modules, programmation orientée objet, exceptions et manipulation de fichiers en Python.",
      en: "Modules, object-oriented programming, exceptions, and file handling in Python.",
    },
    featured: false,
    inCv: false,
  },
  {
    id: "cisco-ccna-intro",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    kind: "training",
    topic: "security-network",
    date: "2025-07",
    verifyUrl: CREDLY_PROFILE,
    description: {
      fr: "Bases des réseaux informatiques, adressage IP et protocoles de communication.",
      en: "Networking fundamentals, IP addressing, and communication protocols.",
    },
    featured: false,
    inCv: true,
  },
];
