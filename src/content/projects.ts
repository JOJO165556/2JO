import type { Project } from "./schema";
import type { StackKey } from "./stack";

export const projects: Project<StackKey>[] = [
  {
    id: "deedbook",
    title: {
      fr: "Deedbook",
      en: "Deedbook",
    },
    summary: {
      fr: "Moteur d'audit PostgreSQL à détection d'altération avec chaînage SHA-256, signatures Ed25519 et SDK Python non bloquant.",
      en: "Tamper-evident PostgreSQL audit engine with SHA-256 chaining, Ed25519 signatures, and a non-blocking Python SDK.",
    },
    objective: {
      fr: "Un journal d'audit stocké dans la même base peut être modifié ou supprimé sans laisser de trace évidente.",
      en: "An audit log stored in the same database can be altered or deleted without leaving obvious evidence.",
    },
    contribution: {
      fr: "Conception et développement du serveur d'ingestion FastAPI, du CLI d'administration, des triggers d'immuabilité PostgreSQL, du rapprochement pgAudit et du SDK publié sur PyPI.",
      en: "Designed and built the FastAPI ingestion server, admin CLI, PostgreSQL immutability triggers, pgAudit reconciliation, and the Python SDK published on PyPI.",
    },
    role: {
      fr: "Auteur et développeur backend",
      en: "Author and backend developer",
    },
    result: {
      fr: "Paquet PyPI deedbook-sdk, image Docker, CI GitHub Actions et politique de sécurité publique. Projet expérimental, non audité.",
      en: "Published PyPI package deedbook-sdk, Docker image, GitHub Actions CI, and public security policy. Experimental and unaudited.",
    },
    stack: ["python", "fastapi", "postgresql", "pgaudit", "ed25519", "docker", "git", "github-actions"],
    images: [],
    demoVideo: "/projects/deedbook/demo.mp4",
    architectureSvg: "/projects/deedbook/architecture.svg",
    repoUrl: "https://github.com/JOJO165556/deedbook",
    featured: true,
    license: "MIT",
    offlineDemo: true,
    inCv: true,
    decisions: [
      {
        fr: "Rôles PostgreSQL à moindres privilèges (ingestion en INSERT uniquement, lecture seule) et triggers bloquant UPDATE, DELETE et TRUNCATE.",
        en: "Least-privilege PostgreSQL roles (INSERT-only ingest, read-only query) and triggers blocking UPDATE, DELETE, and TRUNCATE.",
      },
      {
        fr: "File mémoire bornée et worker asynchrone dans le SDK pour éviter qu'une panne du collecteur ne fasse tomber l'application hôte.",
        en: "Bounded in-memory queue and async background worker in the SDK so collector downtime never crashes the host app.",
      },
      {
        fr: "Masquage HMAC des données personnelles pour permettre les recherches d'audit sans exposer les valeurs en clair.",
        en: "HMAC hashing of personal data to allow audit lookups without exposing raw values.",
      },
    ],
  },
  {
    id: "cryptotracker-lab",
    title: {
      fr: "CryptoTracker Lab",
      en: "CryptoTracker Lab",
    },
    summary: {
      fr: "Monolithe modulaire Django explorant huit styles d'API (REST, GraphQL, WebSocket, SSE, gRPC, JSON-RPC, Webhooks, SOAP) avec 15 ADR.",
      en: "Django modular monolith exploring eight API styles (REST, GraphQL, WebSocket, SSE, gRPC, JSON-RPC, Webhooks, SOAP) backed by 15 ADRs.",
    },
    objective: {
      fr: "Comparer concrètement plusieurs styles d'API et leurs compromis de performance, sécurité et résilience dans une même base de code.",
      en: "Compare multiple API styles and their performance, security, and resilience trade-offs inside one coherent codebase.",
    },
    contribution: {
      fr: "Architecture complète en sept modules (Identity, Wallet, Market, Trading, Analytics, Notification, Payment), rédaction de 15 ADR, développement guidé par les tests (TDD avec pytest), benchmarks et mécanismes de résilience.",
      en: "Built seven modules (Identity, Wallet, Market, Trading, Analytics, Notification, Payment), authored 15 ADRs, practiced test-driven development (TDD with pytest), benchmarks, and resilience mechanisms.",
    },
    role: {
      fr: "Architecte et développeur backend",
      en: "Architect and backend developer",
    },
    stack: ["python", "django", "graphql", "grpc", "websockets", "celery", "redis", "clean-arch", "tdd", "pytest"],
    images: ["/projects/cryptotracker-lab/1.webp"],
    architectureSvg: "/projects/cryptotracker-lab/architecture.svg",
    repoUrl: "https://github.com/JOJO165556/cryptotracker-lab",
    featured: true,
    offlineDemo: true,
    inCv: true,
    decisions: [
      {
        fr: "Découpage interne domain / application / infrastructure / interfaces par module pour garder les frontières explicites.",
        en: "Internal domain / application / infrastructure / interfaces split per module to keep boundaries explicit.",
      },
      {
        fr: "Retry, circuit breaker et rate limiting documentés par ADR dédiés.",
        en: "Retry, circuit breaker, and rate limiting documented in dedicated ADRs.",
      },
      {
        fr: "DataLoader côté GraphQL et Redis Pub/Sub pour les flux WebSocket.",
        en: "GraphQL DataLoader for batching and Redis Pub/Sub for WebSocket streams.",
      },
    ],
  },
  {
    id: "speedup-lab",
    title: {
      fr: "speedup-lab",
      en: "speedup-lab",
    },
    summary: {
      fr: "Banc d'essai de performance Python : profilage cProfile et line_profiler, threads contre processus, GIL et loi d'Amdahl.",
      en: "Python performance benchmark lab: cProfile and line_profiler profiling, threads vs processes, GIL demo, and Amdahl's law.",
    },
    objective: {
      fr: "Éviter les optimisations à l'aveugle sur des charges mixtes CPU et entrées/sorties en Python.",
      en: "Avoid guesswork optimization on mixed CPU and I/O workloads in Python.",
    },
    contribution: {
      fr: "Protocole de mesure par médiane sur cinq répétitions, parallélisation concurrent.futures (1, 2, 4 et 8 workers), tracé théorie contre mesures et vérification SHA-256 des résultats.",
      en: "Built a 5-run median benchmark protocol, concurrent.futures variants (1, 2, 4, 8 workers), theory-vs-actual plotting, and SHA-256 result checks.",
    },
    role: {
      fr: "Auteur",
      en: "Author",
    },
    stack: ["python", "profiling", "ed25519"],
    images: ["/projects/speedup-lab/1.webp"],
    architectureSvg: "/projects/speedup-lab/architecture.svg",
    repoUrl: "https://github.com/JOJO165556/speedup-lab",
    featured: true,
    offlineDemo: true,
    inCv: true,
    decisions: [
      {
        fr: "Calcul de la fraction parallélisable à partir du profilage avant de lancer le benchmark multi-workers.",
        en: "Derived the parallelizable fraction from profiling before running multi-worker benchmarks.",
      },
      {
        fr: "Contrôle systématique d'intégrité séquentiel contre parallèle par empreinte SHA-256.",
        en: "Systematic sequential-vs-parallel integrity check via SHA-256 digests.",
      },
    ],
  },
  {
    id: "etp",
    title: {
      fr: "Enterprise Talent Platform (ETP)",
      en: "Enterprise Talent Platform (ETP)",
    },
    summary: {
      fr: "ATS multi-entreprises avec isolation tenant, RBAC, recherche plein texte et spatiale PostGIS, et tâches asynchrones Celery.",
      en: "Multi-tenant ATS platform with strict tenant isolation, RBAC, PostgreSQL full-text and PostGIS search, and Celery workers.",
    },
    objective: {
      fr: "Centraliser la publication d'offres, le tri de CV PDF et le suivi des candidatures pour plusieurs entreprises dans une même plateforme cloisonnée.",
      en: "Centralize job postings, PDF resume parsing, and hiring pipelines for multiple companies inside one isolated platform.",
    },
    contribution: {
      fr: "Développement du backend FastAPI, des workers Celery/Redis, du stockage MinIO, du matching hybride multi-fournisseurs avec repli automatique et du frontend Next.js.",
      en: "Built the FastAPI backend, Celery/Redis workers, MinIO storage, multi-provider AI matching with automatic fallback, and the Next.js frontend.",
    },
    role: {
      fr: "Développeur full-stack à dominante backend",
      en: "Full-stack developer (backend focus)",
    },
    stack: ["python", "fastapi", "postgresql", "postgis", "celery", "redis", "minio", "nextjs", "typescript"],
    images: ["/projects/etp/1.webp", "/projects/etp/2.webp", "/projects/etp/3.webp"],
    architectureSvg: "/projects/etp/architecture.svg",
    repoUrl: "https://github.com/JOJO165556/ETP",
    offlineDemo: true,
    inCv: true,
    decisions: [
      {
        fr: "RBAC à quatre rôles et cloisonnement strict par entreprise dès la couche de requête.",
        en: "Four-role RBAC with strict tenant isolation enforced at the query layer.",
      },
      {
        fr: "Basculement automatique entre fournisseurs de matching IA pour éviter un point de panne unique.",
        en: "Automatic fallback across AI matching providers to avoid a single point of failure.",
      },
    ],
  },
  {
    id: "church-platform",
    title: {
      fr: "Portail numérique communautaire (PWA)",
      en: "Community Digital Portal (PWA)",
    },
    summary: {
      fr: "Plateforme web pour une communauté religieuse avec membres, directs, chat WebSocket et notifications push.",
      en: "Web platform for a church community with member accounts, live streams, WebSocket chat, and push alerts.",
    },
    objective: {
      fr: "Regrouper la vie communautaire et la médiathèque dans un seul outil accessible sur mobile.",
      en: "Bring community life and the media library into a single mobile-friendly web tool.",
    },
    contribution: {
      fr: "Backend Django 5 et Django Ninja organisé en modules par couches (domain, application, infrastructure, interfaces), chat temps réel Django Channels/Redis, alertes push et interface React/TypeScript/Tailwind.",
      en: "Built the Django 5 and Django Ninja backend organized into layered modules (domain, application, infrastructure, interfaces), Django Channels/Redis real-time chat, push alerts, and the React/TypeScript/Tailwind frontend.",
    },
    role: {
      fr: "Développeur full-stack",
      en: "Full-stack developer",
    },
    stack: ["python", "django", "django-ninja", "django-channels", "redis", "websockets", "react", "typescript", "tailwind"],
    images: [
      "/projects/church-platform/1.webp",
      "/projects/church-platform/2.webp",
      "/projects/church-platform/3.webp",
    ],
    mobileImages: [0],
    architectureSvg: "/projects/church-platform/architecture.svg",
    liveUrl: "https://church-frontend-im9h.vercel.app/",
    featured: true,
    offlineDemo: false,
    isPrivate: true,
    inCv: true,
    decisions: [
      {
        fr: "Découpage modulaire en couches (domain, application avec commands/queries, infrastructure, interfaces) pour mieux séparer la logique métier des intégrations externes (YouTube, notifications).",
        en: "Layered module split (domain, application with commands/queries, infrastructure, interfaces) to separate business logic from external services (YouTube, push notifications).",
      },
      {
        fr: "WebSockets dédiés au chat en direct et synchronisation des contenus multimédias.",
        en: "Dedicated WebSockets for live chat and automated media content synchronization.",
      },
    ],
  },
  {
    id: "cir",
    title: {
      fr: "CIR (stage KAUZA)",
      en: "CIR (KAUZA internship)",
    },
    summary: {
      fr: "Application mobile Flutter réalisée durant mon stage chez KAUZA.",
      en: "Flutter mobile application built during my internship at KAUZA.",
    },
    objective: {
      fr: "Contribuer à une application mobile en contexte d'entreprise avec persistance locale et gestion réseau.",
      en: "Contribute to a mobile application in a team environment with local persistence and network awareness.",
    },
    contribution: {
      fr: "Développement mobile Flutter et Dart au sein de l'équipe technique chez KAUZA.",
      en: "Flutter and Dart mobile development within the engineering team at KAUZA.",
    },
    role: {
      fr: "Stagiaire développeur mobile",
      en: "Mobile developer intern",
    },
    stack: ["dart", "flutter"],
    images: ["/projects/cir/1.webp", "/projects/cir/2.webp", "/projects/cir/3.webp"],
    mobileImages: [0, 1, 2],
    featured: true,
    offlineDemo: true,
    isPrivate: true,
    inCv: true,
    decisions: [
      {
        fr: "Architecture modulaire séparant l'interface, la logique métier et l'accès aux données locales.",
        en: "Modular architecture separating UI, business logic, and local data access.",
      },
    ],
  },
  {
    id: "marketflow-backend",
    title: {
      fr: "MarketFlow Backend",
      en: "MarketFlow Backend",
    },
    summary: {
      fr: "API collaborative multi-tenant de gestion de point de vente (caisse, stocks, utilisateurs, ventes).",
      en: "Collaborative multi-tenant point-of-sale backend API (checkout, inventory, users, sales).",
    },
    objective: {
      fr: "Structurer un backend transactionnel fiable en équipe pour gérer les ventes et les stocks en magasin.",
      en: "Structure a reliable transactional backend as a team for retail sales and inventory management.",
    },
    contribution: {
      fr: "Contributions sur les modules ventes et lignes de vente : transactions atomiques de vente avec gestion du stock, pagination, enums Prisma, RolesGuard et documentation API.",
      en: "Contributed to the sales and sale-items modules: atomic sale transactions with stock updates, pagination, Prisma enums, RolesGuard, and API response documentation.",
    },
    role: {
      fr: "Contributeur backend (équipe)",
      en: "Backend contributor (team)",
    },
    stack: ["typescript", "nestjs", "prisma", "postgresql", "redis", "docker"],
    images: [
      "/projects/marketflow-backend/1.webp",
      "/projects/marketflow-backend/2.webp",
      "/projects/marketflow-backend/3.webp",
    ],
    architectureSvg: "/projects/marketflow-backend/architecture.svg",
    repoUrl: "https://github.com/MARKET-FLOW/MARKETFLOW-BACKEND",
    offlineDemo: true,
    inCv: true,
    decisions: [
      {
        fr: "Transactions atomiques sur la création de vente pour maintenir la cohérence du stock.",
        en: "Atomic transactions on sale creation to keep inventory consistent.",
      },
      {
        fr: "Pagination typée (DTO générique) et garde de rôles pour sécuriser les endpoints de vente.",
        en: "Typed pagination DTOs and role-based guard to secure sales endpoints.",
      },
    ],
  },
  {
    id: "mysql-backup-dr",
    title: {
      fr: "Sauvegarde, restauration et continuité BDD (PITR, RTO, RPO)",
      en: "Database Backup, Recovery and Continuity Lab (PITR, RTO, RPO)",
    },
    summary: {
      fr: "Travaux pratiques en groupe sur MySQL 8.4 et PostgreSQL 16 : sauvegardes à chaud, PITR, objectifs RTO/RPO, chiffrement GPG AES-256 et règle 3-2-1.",
      en: "Group lab on MySQL 8.4 and PostgreSQL 16: hot backups, PITR, RTO/RPO targets, GPG AES-256 encryption, and the 3-2-1 backup rule.",
    },
    objective: {
      fr: "Tester de bout en bout une chaîne de sauvegarde, de vérification d'intégrité et de reprise après incident avec des objectifs RTO et RPO mesurables.",
      en: "Test an end-to-end backup, integrity verification, and disaster recovery workflow with measurable RTO and RPO targets.",
    },
    contribution: {
      fr: "Mise en place Docker Compose avec stockage hors-site simulé, scripts de sauvegarde logique et physique (mysqldump, pg_dump, Percona XtraBackup, pg_basebackup), PITR via binlogs/WAL et vérification SHA-256.",
      en: "Set up Docker Compose with simulated offsite vault, logical and physical backup scripts, PITR via binlogs/WAL, and SHA-256 verification.",
    },
    role: {
      fr: "Contributeur (projet en groupe)",
      en: "Contributor (group project)",
    },
    stack: ["mysql", "postgresql", "xtrabackup", "bash", "docker", "linux"],
    images: [],
    architectureSvg: "/projects/mysql-backup-dr/architecture.svg",
    offlineDemo: true,
    isPrivate: true,
    inCv: true,
    decisions: [
      {
        fr: "Chiffrement GPG AES-256 et empreinte SHA-256 systématique avant archivage vers le profil hors-site.",
        en: "GPG AES-256 encryption and SHA-256 verification before archiving to the offsite vault profile.",
      },
    ],
  },
  {
    id: "job-watcher",
    title: {
      fr: "Job Watcher",
      en: "Job Watcher",
    },
    summary: {
      fr: "Pipeline automatisé de veille d'offres backend avec déduplication, score de fiabilité et alertes Telegram.",
      en: "Automated backend job monitoring pipeline with deduplication, reliability scoring, and Telegram alerts.",
    },
    objective: {
      fr: "Filtrer efficacement des dizaines d'offres backend à distance sans vérifier manuellement plusieurs sources chaque semaine.",
      en: "Filter remote backend job postings reliably without manually checking multiple boards each week.",
    },
    contribution: {
      fr: "Collecte RSS/API, normalisation, stockage PostgreSQL/SQLAlchemy, filtrage par stack, score de fiabilité (0 à 100) et notification Telegram planifiée deux fois par semaine.",
      en: "Built RSS/API collection, normalization, PostgreSQL/SQLAlchemy storage, stack filtering, reliability scoring (0 to 100), and twice-weekly Telegram alerts.",
    },
    role: {
      fr: "Auteur",
      en: "Author",
    },
    stack: ["python", "fastapi", "sqlalchemy", "postgresql", "pydantic", "docker"],
    images: ["/projects/job-watcher/1.webp", "/projects/job-watcher/2.webp"],
    mobileImages: [0, 1],
    offlineDemo: true,
    isPrivate: true,
    inCv: false,
    decisions: [
      {
        fr: "Déduplication en base et score heuristique pour limiter le bruit des offres répétées ou incomplètes.",
        en: "Database deduplication and heuristic scoring to cut noise from duplicate or incomplete listings.",
      },
    ],
  },
  {
    id: "portfolio-2jo",
    title: {
      fr: "Portfolio 2JO",
      en: "2JO Portfolio",
    },
    summary: {
      fr: "Portfolio bilingue (FR/EN) construit autour d'une source de contenu unique typée alimentant le site web et le CV imprimable.",
      en: "Bilingual (FR/EN) portfolio built around a single typed content source powering both the website and the printable CV.",
    },
    objective: {
      fr: "Maintenir le site, les fiches de projets et le CV à jour depuis un seul dossier sans duplication ni édition manuelle de fichiers séparés.",
      en: "Keep the website, project cards, and CV in sync from a single folder with no duplication or manual edits across separate files.",
    },
    contribution: {
      fr: "Conception de la direction visuelle Carbone et laiton, architecture React/TypeScript stricte, pipeline d'images WebP/AVIF (sharp) et animations légères.",
      en: "Designed the Carbon and Brass visual direction, strict React/TypeScript architecture, sharp WebP/AVIF image pipeline, and lightweight animations.",
    },
    role: {
      fr: "Auteur",
      en: "Author",
    },
    stack: ["typescript", "react", "tailwind", "git"],
    images: [
      "/projects/portfolio-2jo/1.webp",
      "/projects/portfolio-2jo/2.webp",
      "/projects/portfolio-2jo/3.webp",
      "/projects/portfolio-2jo/4.webp",
      "/projects/portfolio-2jo/5.webp",
      "/projects/portfolio-2jo/6.webp",
      "/projects/portfolio-2jo/7.webp",
      "/projects/portfolio-2jo/8.webp",
    ],
    mobileImages: [3, 4, 5, 6, 7],
    repoUrl: "https://github.com/JOJO165556/2JO",
    offlineDemo: false,
    inCv: false,
    decisions: [
      {
        fr: "Contenu strictement séparé de l'interface dans src/content/ avec traduction FR/EN vérifiée à la compilation TypeScript.",
        en: "Content strictly separated from UI inside src/content/ with FR/EN translations enforced at TypeScript compile time.",
      },
      {
        fr: "HTML complet accessible sans WebGL ; la couche 3D est ajoutée en différé par-dessus.",
        en: "Complete HTML site accessible without WebGL; the 3D layer is lazily mounted on top.",
      },
    ],
  },
  {
    id: "cva",
    title: {
      fr: "CVA (Centre Vétérinaire d'Adidogomé)",
      en: "CVA (Adidogomé Veterinary Center)",
    },
    summary: {
      fr: "Site vitrine rapide déployé sur Vercel pour une clinique vétérinaire à Lomé.",
      en: "Fast showcase website deployed on Vercel for a veterinary clinic in Lomé.",
    },
    objective: {
      fr: "Offrir une présence en ligne claire avec prise de contact directe par appel et WhatsApp.",
      en: "Provide a clear online presence with direct phone and WhatsApp contact.",
    },
    contribution: {
      fr: "Développement Vue 3 / Vite / Tailwind CSS v4, optimisation des images WebP et SEO de base.",
      en: "Built with Vue 3 / Vite / Tailwind CSS v4, WebP image optimization, and basic SEO.",
    },
    role: {
      fr: "Développeur frontend",
      en: "Frontend developer",
    },
    stack: ["vue", "tailwind"],
    images: ["/projects/cva/1.webp"],
    repoUrl: "https://github.com/JOJO165556/CVA",
    liveUrl: "https://cva-lome.vercel.app/",
    offlineDemo: false,
    inCv: false,
    decisions: [
      {
        fr: "Tokens CSS dédiés, robots.txt, sitemap.xml et balises Open Graph.",
        en: "Dedicated CSS tokens, robots.txt, sitemap.xml, and Open Graph metadata.",
      },
    ],
  },
  {
    id: "iai-chat",
    title: {
      fr: "IAI-CHAT",
      en: "IAI-CHAT",
    },
    summary: {
      fr: "Monorepo de messagerie chiffrée de bout en bout (Bluetooth mesh en priorité, relais réseau en repli) pour le club IAI Open Source.",
      en: "End-to-end encrypted messaging monorepo (Bluetooth mesh first, network relay fallback) for the IAI Open Source club.",
    },
    objective: {
      fr: "Permettre la communication sur le campus même sans connexion internet stable.",
      en: "Enable campus communication even without a reliable internet connection.",
    },
    contribution: {
      fr: "Implémentation du paquet crypto_engine (Ed25519 / X25519, chiffrement E2EE, tests unitaires) et rédaction du modèle de menaces.",
      en: "Implemented the crypto_engine package (Ed25519 / X25519, E2EE encryption, unit tests) and authored the threat model.",
    },
    role: {
      fr: "Contributeur (pôle protocole et sécurité)",
      en: "Contributor (protocol and security team)",
    },
    stack: ["dart", "flutter", "e2ee"],
    images: [],
    repoUrl: "https://github.com/IAI-OpenSource/IAI-CHAT",
    offlineDemo: true,
    inCv: false,
    decisions: [
      {
        fr: "Primitives Ed25519 et X25519 isolées dans un paquet crypto_engine testé indépendamment du transport.",
        en: "Ed25519 and X25519 primitives isolated in a crypto_engine package tested independently from transport.",
      },
    ],
  },
  {
    id: "distrib-plus",
    title: {
      fr: "DistribPlus",
      en: "DistribPlus",
    },
    summary: {
      fr: "Pipeline décisionnel conteneurisé : ingestion Python, modèle en étoile PostgreSQL, dbt Core, Prefect et Metabase.",
      en: "Containerized BI pipeline: Python ingestion, PostgreSQL star schema, dbt Core, Prefect, and Metabase.",
    },
    objective: {
      fr: "Fiabiliser la consolidation d'indicateurs de distribution issus de plusieurs sources.",
      en: "Consolidate distribution indicators reliably across multiple source files.",
    },
    contribution: {
      fr: "Mise en place du dépôt PostgreSQL, des transformations dbt, de l'orchestration Prefect et de la stack Docker Compose.",
      en: "Set up the PostgreSQL warehouse, dbt transformations, Prefect orchestration, and Docker Compose stack.",
    },
    role: {
      fr: "Développeur backend et pipeline",
      en: "Backend and pipeline developer",
    },
    stack: ["python", "postgresql", "dbt", "prefect", "docker"],
    images: [
      "/projects/distrib-plus/1.webp",
      "/projects/distrib-plus/2.webp",
      "/projects/distrib-plus/3.webp",
    ],
    repoUrl: "https://github.com/JOJO165556/DistribPlus",
    featured: true,
    offlineDemo: true,
    inCv: false,
    decisions: [
      {
        fr: "Exposition de PostgreSQL limitée à l'interface locale dans Docker Compose.",
        en: "PostgreSQL bound strictly to the local interface in Docker Compose.",
      },
    ],
  },
  {
    id: "tourneo",
    title: {
      fr: "Tourneo",
      en: "Tourneo",
    },
    summary: {
      fr: "Pipeline collaboratif de données logistiques sur le Grand Lomé avec génération, validation, stockage Parquet et analyse.",
      en: "Collaborative logistics data pipeline for Greater Lomé with generation, validation, Parquet storage, and analysis.",
    },
    objective: {
      fr: "Simuler, valider et analyser des données de livraison de manière reproductible avant l'étape d'optimisation de tournées.",
      en: "Simulate, validate, and analyze delivery data reproducibly ahead of route optimization.",
    },
    contribution: {
      fr: "Réalisation du pipeline de données initial (module 1) : génération, référentiel, validation, stockage Parquet, analyse, tableau de bord et tests unitaires.",
      en: "Built the initial data pipeline (module 1): generation, reference data, validation, Parquet storage, analysis, dashboard, and unit tests.",
    },
    role: {
      fr: "Contributeur (module 1, données et validation)",
      en: "Contributor (module 1, data and validation)",
    },
    stack: ["python", "duckdb", "pytest"],
    images: ["/projects/tourneo/1.webp", "/projects/tourneo/2.webp", "/projects/tourneo/3.webp"],
    repoUrl: "https://github.com/JOJO165556/tourneo",
    offlineDemo: true,
    inCv: false,
    decisions: [
      {
        fr: "Séparation claire entre génération, validation et stockage Parquet pour faciliter l'intégration des modules d'optimisation réalisés en équipe.",
        en: "Clear split between generation, validation, and Parquet storage to make team integration with optimization modules straightforward.",
      },
    ],
  },
  {
    id: "seavault",
    title: {
      fr: "SeaVault",
      en: "SeaVault",
    },
    summary: {
      fr: "Surcouche de facturation et de provisionnement pour Seafile, orchestrée avec Docker Compose, Nginx et ngrok.",
      en: "Billing and provisioning wrapper around Seafile, orchestrated with Docker Compose, Nginx, and ngrok.",
    },
    objective: {
      fr: "Transformer un serveur Seafile auto-hébergé en portail de stockage privé administrable et exposable simplement.",
      en: "Turn a self-hosted Seafile instance into a manageable and easily exposable private storage portal.",
    },
    contribution: {
      fr: "Portail Flask, reverse proxy Nginx, exposition contrôlée via tunnels ngrok, MariaDB, Memcached et gestion des volumes persistants en environnement rootless.",
      en: "Built the Flask portal, Nginx reverse proxy, controlled exposure via ngrok tunnels, MariaDB, Memcached, and persistent volume layout for rootless Docker.",
    },
    role: {
      fr: "Auteur",
      en: "Author",
    },
    stack: ["python", "flask", "nginx", "ngrok", "docker", "linux"],
    images: [
      "/projects/seavault/1.webp",
      "/projects/seavault/2.webp",
      "/projects/seavault/3.webp",
    ],
    repoUrl: "https://github.com/JOJO165556/seavault",
    offlineDemo: true,
    inCv: false,
    decisions: [
      {
        fr: "Centralisation des secrets dans .env, isolation des services internes derrière Nginx et profil Docker dédié à l'exposition ngrok.",
        en: "Centralized secrets in .env, isolated internal services behind Nginx, and used a dedicated Docker profile for ngrok exposure.",
      },
    ],
  },
  {
    id: "track-finance",
    title: {
      fr: "Track Finance",
      en: "Track Finance",
    },
    summary: {
      fr: "Application de finances personnelles en FCFA développée selon les exigences d'une connaissance (enveloppes budgétaires, RLS Postgres et cache hors ligne).",
      en: "Personal finance web app in FCFA built to an acquaintance's requirements (budget envelopes, Postgres RLS, and offline cache).",
    },
    objective: {
      fr: "Répondre au besoin d'un tiers souhaitant suivre revenus, dépenses prévues/réalisées et épargne sans mélanger l'affectation budgétaire et les dépenses réelles.",
      en: "Meet a requester's need to track income, planned vs realized expenses, and savings without mixing budget allocation and actual spending.",
    },
    contribution: {
      fr: "Réalisation sur cahier des charges tiers : interface React 19, TypeScript et Tailwind CSS v4, règles métier en entiers FCFA, politiques RLS et snapshot localStorage.",
      en: "Implemented to external requirements: React 19, TypeScript, and Tailwind CSS v4 app, integer FCFA rules, RLS policies, and localStorage snapshot.",
    },
    role: {
      fr: "Développeur (commande / cahier des charges tiers)",
      en: "Developer (built to external requirements)",
    },
    stack: ["typescript", "react", "tailwind", "postgresql"],
    images: [
      "/projects/track-finance/1.webp",
      "/projects/track-finance/2.webp",
      "/projects/track-finance/3.webp",
    ],
    mobileImages: [0, 1, 2],
    repoUrl: "https://github.com/JOJO165556/Track-Finance",
    liveUrl: "https://track-finance-red.vercel.app/",
    offlineDemo: false,
    inCv: false,
    decisions: [
      {
        fr: "Montants stockés en entiers FCFA positifs et isolation des utilisateurs par Row-Level Security.",
        en: "Amounts stored as positive FCFA integers with user isolation via Row-Level Security.",
      },
    ],
  },
  {
    id: "gestion-restaurant",
    title: {
      fr: "Gestion Restau",
      en: "Gestion Restau",
    },
    summary: {
      fr: "Application de bureau Java 21 / Swing / SQLite pour la gestion de restaurant (commandes, produits, stock, statistiques, rôles Admin et Caissier).",
      en: "Java 21 / Swing / SQLite desktop app for restaurant management (orders, products, inventory, statistics, Admin and Cashier roles).",
    },
    objective: {
      fr: "Concevoir en TP une application autonome sans serveur (SQLite embarqué) avec validation atomique des commandes, alertes de stock critique et exports PDF/CSV.",
      en: "Build a standalone serverless desktop app (embedded SQLite) for coursework with atomic order validation, low-stock alerts, and PDF/CSV exports.",
    },
    contribution: {
      fr: "Travail en équipe sur le dépôt principal (MVC 4 couches, SQLite JDBC, Swing) et déclinaison packaging multi-plateforme (.deb, .rpm, .exe) via GitHub Actions.",
      en: "Teamwork on the main repository (4-layer MVC, SQLite JDBC, Swing) plus a cross-platform packaging fork (.deb, .rpm, .exe) automated via GitHub Actions.",
    },
    role: {
      fr: "Développeur (projet de groupe / TP)",
      en: "Developer (team coursework project)",
    },
    stack: ["java", "sql", "github-actions"],
    images: [
      "/projects/gestion-restaurant/1.webp",
      "/projects/gestion-restaurant/2.webp",
      "/projects/gestion-restaurant/3.webp",
      "/projects/gestion-restaurant/4.webp",
    ],
    repoUrl: "https://github.com/Laryssa-crypto/Java_project4",
    offlineDemo: false,
    inCv: false,
    decisions: [
      {
        fr: "Architecture MVC 4 couches (model, dao, service, controller, view) et base SQLite locale sans configuration serveur.",
        en: "4-layer MVC architecture (model, dao, service, controller, view) with zero-config local SQLite storage.",
      },
      {
        fr: "Transactions atomiques à la validation des commandes (déduction de stock + mise à jour d'état) et restitution automatique en cas d'annulation.",
        en: "Atomic transactions on order validation (stock deduction + status update) with automatic restock on cancellation.",
      },
    ],
  },
  {
    id: "monolith-vs-microservices",
    title: {
      fr: "Monolithe vs Microservices (e-commerce)",
      en: "Monolith vs Microservices (e-commerce)",
    },
    summary: {
      fr: "Démonstration comparant une architecture monolithe (ecommerce_project) et son extension en microservices (ecommerce_microservices), réalisée pour un exposé technique.",
      en: "Demo comparing a monolith architecture (ecommerce_project) and its microservices counterpart (ecommerce_microservices), built for a technical presentation.",
    },
    objective: {
      fr: "Illustrer concrètement les différences de découpage, de communication et de complexité opérationnelle entre monolithe et microservices sur un même domaine e-commerce.",
      en: "Concretely illustrate the differences in boundaries, communication, and operational complexity between monolith and microservices on the same e-commerce domain.",
    },
    contribution: {
      fr: "Conception et réalisation des deux implémentations Python pour appuyer la présentation et documenter la progression architecturale.",
      en: "Designed and implemented both Python versions to support the presentation and document architectural trade-offs.",
    },
    role: {
      fr: "Auteur",
      en: "Author",
    },
    stack: ["python", "django", "clean-arch"],
    images: [],
    repoUrl: "https://github.com/JOJO165556/ecommerce_microservices",
    offlineDemo: true,
    inCv: false,
    decisions: [
      {
        fr: "Deux dépôts publics complémentaires : le monolithe de départ et sa déclinaison en services pour rendre les compromis observables.",
        en: "Two complementary public repositories: the initial monolith and its service-oriented extension to make trade-offs observable.",
      },
    ],
  },
  {
    id: "django-series",
    title: {
      fr: "Série de 7 projets backend Django",
      en: "Series of 7 Django Backend Projects",
    },
    summary: {
      fr: "Progression pratique en sept dépôts : blog, gestion de tâches, authentification, e-commerce, auth avancée, API de recrutement et API de suivi de colis.",
      en: "Hands-on progression across seven repositories: blog, task manager, authentication, e-commerce, advanced auth, recruitment API, and parcel tracking API.",
    },
    objective: {
      fr: "Consolider méthodiquement les fondamentaux backend avec Django, du CRUD classique jusqu'aux flux temps réel et à la logique asynchrone.",
      en: "Build solid backend fundamentals with Django methodically, progressing from basic CRUD to real-time streams and async workflows.",
    },
    contribution: {
      fr: "Réalisation autonome des sept mini-projets (dj_serial_projects_1 à 7), chacun ciblant une notion backend précise.",
      en: "Independently built all seven mini-projects (dj_serial_projects_1 to 7), each targeting a specific backend concept.",
    },
    role: {
      fr: "Auteur",
      en: "Author",
    },
    stack: ["python", "django", "postgresql"],
    images: [],
    repoUrl: "https://github.com/JOJO165556/dj_serial_projects_7_tracking_api",
    offlineDemo: true,
    inCv: false,
    decisions: [
      {
        fr: "Regroupement volontaire en une seule fiche pour montrer la progression sans diluer la section Projets.",
        en: "Intentionally grouped into one entry to highlight progression without cluttering the Projects section.",
      },
    ],
  },
];
