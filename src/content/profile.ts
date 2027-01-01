import type { ProfileContent } from "./schema";

export const profile: ProfileContent = {
  fullName: "Yao Josué HOUNKPATI",
  roleTitle: {
    fr: "Développeur Backend | L3 GLSI",
    en: "Backend Developer | Software Engineering Student",
  },
  motto: {
    fr: "Comprendre, tester, concevoir.",
    en: "Understand, test, design.",
  },
  tagline: {
    fr: "Développeur backend basé à Lomé (Togo).\nJe travaille principalement avec Python (FastAPI, Django), PostgreSQL, Docker et TypeScript, sur des projets comme Deedbook, CryptoTracker Lab et ETP.",
    en: "Backend developer based in Lomé, Togo.\nI mainly work with Python (FastAPI, Django), PostgreSQL, Docker, and TypeScript across projects like Deedbook, CryptoTracker Lab, and ETP.",
  },
  location: {
    fr: "Lomé, Togo",
    en: "Lomé, Togo",
  },
  drivingLicense: {
    fr: "Permis B",
    en: "Driver's license B",
  },
  availability: {
    fr: "Ouvert aux opportunités backend à distance et aux collaborations techniques.",
    en: "Open to remote backend opportunities and technical collaborations.",
  },
  heroAdrs: [
    {
      id: "adr-non-blocking-queue",
      code: "ADR-01",
      title: {
        fr: "File non bloquante côté SDK",
        en: "Non-blocking SDK queue",
      },
      context: {
        fr: "Éviter qu'une indisponibilité du collecteur d'audit ne ralentisse ou ne fasse tomber l'application hôte.",
        en: "Prevent audit collector downtime from slowing down or crashing the host application.",
      },
      tradeoff: {
        fr: "File mémoire bornée et worker asynchrone : zéro blocage sur le chemin critique, au prix d'une perte contrôlée si le tampon sature.",
        en: "Bounded in-memory queue and async worker: zero critical-path blocking, trading off controlled drops if the buffer saturates.",
      },
      projectId: "deedbook",
      projectLabel: { fr: "Voir Deedbook", en: "See Deedbook" },
    },
    {
      id: "adr-tamper-evident-log",
      code: "ADR-02",
      title: {
        fr: "Journal d'audit détectable",
        en: "Tamper-evident audit log",
      },
      context: {
        fr: "Rendre toute altération ou suppression d'événement repérable, y compris depuis un accès direct à la base.",
        en: "Make any event alteration or deletion detectable, including direct database access.",
      },
      tradeoff: {
        fr: "Chaînage SHA-256, signatures Ed25519 et rapprochement pgAudit : intégrité vérifiable, mais surcoût d'écriture et gestion de clés à assumer.",
        en: "SHA-256 chaining, Ed25519 signatures, and pgAudit reconciliation: verifiable integrity at the cost of write overhead and key management.",
      },
      projectId: "deedbook",
      projectLabel: { fr: "Voir Deedbook", en: "See Deedbook" },
    },
    {
      id: "adr-monolith-vs-services",
      code: "ADR-03",
      title: {
        fr: "Monolithe modulaire vs services",
        en: "Modular monolith vs services",
      },
      context: {
        fr: "Choisir le bon découpage architectural sans payer trop tôt la complexité opérationnelle du distribué.",
        en: "Pick the right architectural boundary without paying distributed-system operational overhead too early.",
      },
      tradeoff: {
        fr: "Modules isolés dans un monolithe Django documenté par 15 ADR et comparaison concrète avec une version microservices e-commerce.",
        en: "Isolated modules inside a Django monolith backed by 15 ADRs, paired with a concrete e-commerce microservices comparison.",
      },
      projectId: "cryptotracker-lab",
      projectLabel: { fr: "Voir CryptoTracker Lab", en: "See CryptoTracker Lab" },
    },
  ],
  introTerminalLines: [
    {
      fr: "whoami : Yao Josué HOUNKPATI",
      en: "whoami: Yao Josué HOUNKPATI",
    },
    {
      fr: "role   : Développeur Backend | L3 GLSI (Lomé, Togo)",
      en: "role: Backend Developer | Software Engineering Student (Lomé, Togo)",
    },
    {
      fr: "stack  : Python, FastAPI, Django, PostgreSQL, Docker, TypeScript",
      en: "stack: Python, FastAPI, Django, PostgreSQL, Docker, TypeScript",
    },
    {
      fr: "focus  : System Design et fiabilité logicielle (en cours d'approfondissement)",
      en: "focus: System Design and software reliability (actively deepening)",
    },
  ],
  journey: [
    {
      fr: "J'ai commencé mon parcours universitaire par une première année de mathématiques à la Faculté des Sciences (FDS) de l'Université de Lomé (2023 à 2024), avant de rejoindre l'IAI-Togo en Génie Logiciel et Systèmes d'Information (depuis 2024).",
      en: "I started university with a first year in mathematics at the Faculty of Sciences (FDS) of the University of Lomé (2023 to 2024), before joining IAI-Togo in Software Engineering and Information Systems (since 2024).",
    },
    {
      fr: "En construisant des applications concrètes, notamment le site PWA d'une communauté religieuse, j'ai confirmé mon attrait pour le développement backend, la modélisation de données et la robustesse des services.",
      en: "While building real applications, including a PWA website for a church community, I confirmed my focus on backend engineering, data modeling, and service reliability.",
    },
    {
      fr: "Mon stage chez KAUZA (juin à août 2026) m'a confronté aux réalités du développement en entreprise. Depuis septembre 2026, je poursuis en poste contractuel comme développeur web junior.",
      en: "My internship at KAUZA (June to August 2026) exposed me to real-world engineering workflows. Since September 2026, I have been working in a contract role as a junior web developer.",
    },
  ],
  goals: [
    {
      fr: "Aujourd'hui, je me concentre sur le développement backend et j'approfondis le System Design de manière transversale pour mieux structurer les services et anticiper leurs compromis.",
      en: "Today, I focus on backend development and actively deepen System Design across projects to structure services thoughtfully and reason about trade-offs.",
    },
    {
      fr: "J'approfondis également le SRE (fiabilité, continuité, résilience) en parallèle comme atout complémentaire au System Design, et j'utilise quelques outils DevOps au besoin.",
      en: "I am also deepening SRE (reliability, continuity, resilience) alongside System Design as a complementary strength, and I use a few DevOps tools as needed.",
    },
    {
      fr: "Mon objectif à long terme est d'évoluer vers un rôle de System Architect capable de prendre des décisions techniques justifiées et durables.",
      en: "My long-term goal is to grow into a System Architect capable of making justified and sustainable technical decisions.",
    },
  ],
  principles: [
    {
      id: "measure-before-optimizing",
      title: {
        fr: "Mesurer avant d'optimiser",
        en: "Measure before optimizing",
      },
      description: {
        fr: "Dans speedup-lab, j'ai profilé une charge mixte CPU/IO avec cProfile et line_profiler, comparé threads et processus face au GIL, et confronté les gains mesurés à la loi d'Amdahl avec contrôle d'intégrité SHA-256.",
        en: "In speedup-lab, I profiled a mixed CPU/IO workload with cProfile and line_profiler, compared threads and processes under the GIL, and checked measured speedups against Amdahl's law with SHA-256 verification.",
      },
      evidenceProjectId: "speedup-lab",
      evidenceLabel: {
        fr: "Preuve : speedup-lab",
        en: "Evidence: speedup-lab",
      },
    },
    {
      id: "design-for-tamper-evidence",
      title: {
        fr: "Concevoir pour la fiabilité et l'intégrité",
        en: "Design for reliability and integrity",
      },
      description: {
        fr: "Sur Deedbook, j'ai isolé l'application hôte avec un SDK asynchrone à file bornée pour qu'une panne du moteur d'audit ne bloque jamais le service principal, tout en combinant chaînage SHA-256, signatures Ed25519 et rapprochement pgAudit.",
        en: "On Deedbook, I isolated host apps using a bounded async queue SDK so an audit engine outage never blocks the main service, combining SHA-256 chaining, Ed25519 signatures, and pgAudit reconciliation.",
      },
      evidenceProjectId: "deedbook",
      evidenceLabel: {
        fr: "Preuve : Deedbook",
        en: "Evidence: Deedbook",
      },
    },
    {
      id: "document-tradeoffs",
      title: {
        fr: "Justifier les choix par écrit",
        en: "Document trade-offs in writing",
      },
      description: {
        fr: "Dans CryptoTracker Lab, j'ai structuré un monolithe modulaire Django en Clean Architecture et consigné 15 ADR pour documenter chaque style d'API (REST, GraphQL, gRPC, WebSocket, SSE, JSON-RPC, Webhooks, SOAP) et ses mécanismes de résilience.",
        en: "In CryptoTracker Lab, I structured a Django modular monolith with Clean Architecture and wrote 15 ADRs to document each API style (REST, GraphQL, gRPC, WebSocket, SSE, JSON-RPC, Webhooks, SOAP) and its resilience patterns.",
      },
      evidenceProjectId: "cryptotracker-lab",
      evidenceLabel: {
        fr: "Preuve : CryptoTracker Lab",
        en: "Evidence: CryptoTracker Lab",
      },
    },
  ],
};
