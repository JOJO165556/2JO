import type { L10n, StackCategory, StackItem } from "./schema";

export const stackCategoryLabels: Record<StackCategory, L10n> = {
  language: { fr: "Langages", en: "Languages" },
  backend: { fr: "Backend et API", en: "Backend and APIs" },
  database: { fr: "Bases de données et cache", en: "Databases and cache" },
  frontend: { fr: "Frontend", en: "Frontend" },
  devops: { fr: "Infrastructure et outillage", en: "Infrastructure and tooling" },
  architecture: { fr: "Architecture et qualité", en: "Architecture and quality" },
};

const stackEntries = [
  { key: "python", label: "Python", category: "language", featuredInWorld: true, inCv: true },
  { key: "typescript", label: "TypeScript", category: "language", featuredInWorld: true, inCv: true },
  { key: "sql", label: "SQL", category: "language", featuredInWorld: false, inCv: true },
  { key: "bash", label: "Bash", category: "language", featuredInWorld: false, inCv: true },
  { key: "dart", label: "Dart", category: "language", featuredInWorld: false, inCv: false },

  { key: "fastapi", label: "FastAPI", category: "backend", featuredInWorld: true, inCv: true },
  { key: "django", label: "Django", category: "backend", featuredInWorld: true, inCv: true },
  { key: "django-ninja", label: "Django Ninja", category: "backend", featuredInWorld: false, inCv: true },
  { key: "django-channels", label: "Django Channels", category: "backend", featuredInWorld: false, inCv: false },
  { key: "nestjs", label: "NestJS", category: "backend", featuredInWorld: false, inCv: true },
  { key: "flask", label: "Flask", category: "backend", featuredInWorld: false, inCv: false },
  { key: "celery", label: "Celery", category: "backend", featuredInWorld: false, inCv: true },
  { key: "graphql", label: "GraphQL", category: "backend", featuredInWorld: false, inCv: false },
  { key: "grpc", label: "gRPC", category: "backend", featuredInWorld: false, inCv: false },
  { key: "websockets", label: "WebSockets", category: "backend", featuredInWorld: false, inCv: true },
  { key: "pydantic", label: "Pydantic", category: "backend", featuredInWorld: false, inCv: false },

  { key: "postgresql", label: "PostgreSQL", category: "database", featuredInWorld: true, inCv: true },
  { key: "postgis", label: "PostGIS", category: "database", featuredInWorld: false, inCv: false },
  { key: "pgaudit", label: "pgAudit", category: "database", featuredInWorld: false, inCv: true },
  { key: "mysql", label: "MySQL", category: "database", featuredInWorld: false, inCv: true },
  { key: "redis", label: "Redis", category: "database", featuredInWorld: true, inCv: true },
  { key: "neo4j", label: "Neo4j", category: "database", featuredInWorld: false, inCv: true },
  { key: "prisma", label: "Prisma", category: "database", featuredInWorld: false, inCv: false },
  { key: "sqlalchemy", label: "SQLAlchemy", category: "database", featuredInWorld: false, inCv: true },
  { key: "duckdb", label: "DuckDB", category: "database", featuredInWorld: false, inCv: false },
  { key: "minio", label: "MinIO", category: "database", featuredInWorld: false, inCv: false },

  { key: "react", label: "React", category: "frontend", featuredInWorld: true, inCv: true },
  { key: "nextjs", label: "Next.js", category: "frontend", featuredInWorld: true, inCv: true },
  { key: "vue", label: "Vue 3", category: "frontend", featuredInWorld: false, inCv: false },
  { key: "tailwind", label: "Tailwind CSS", category: "frontend", featuredInWorld: false, inCv: true },
  { key: "flutter", label: "Flutter", category: "frontend", featuredInWorld: false, inCv: false },

  { key: "docker", label: "Docker", category: "devops", featuredInWorld: true, inCv: true },
  { key: "nginx", label: "Nginx", category: "devops", featuredInWorld: false, inCv: true },
  { key: "ngrok", label: "ngrok", category: "devops", featuredInWorld: false, inCv: false },
  { key: "git", label: "Git / GitHub Actions", category: "devops", featuredInWorld: false, inCv: true },
  { key: "linux", label: "Linux", category: "devops", featuredInWorld: false, inCv: true },
  { key: "sentry", label: "Sentry", category: "devops", featuredInWorld: false, inCv: false },
  { key: "pytest", label: "pytest", category: "devops", featuredInWorld: false, inCv: true },
  { key: "dbt", label: "dbt Core", category: "devops", featuredInWorld: false, inCv: false },
  { key: "prefect", label: "Prefect", category: "devops", featuredInWorld: false, inCv: false },
  { key: "xtrabackup", label: "Percona XtraBackup", category: "devops", featuredInWorld: false, inCv: true },

  { key: "ed25519", label: "Ed25519 / SHA-256", category: "architecture", featuredInWorld: false, inCv: true },
  { key: "clean-arch", label: "Clean Architecture / DDD", category: "architecture", featuredInWorld: false, inCv: true },
  { key: "tdd", label: "TDD", category: "architecture", featuredInWorld: false, inCv: true },
  { key: "trivy", label: "Trivy", category: "architecture", featuredInWorld: false, inCv: false },
  { key: "gitleaks", label: "Gitleaks", category: "architecture", featuredInWorld: false, inCv: false },
  { key: "ruff", label: "Ruff", category: "architecture", featuredInWorld: false, inCv: false },
  { key: "sonarqube", label: "SonarQube", category: "architecture", featuredInWorld: false, inCv: false },
  { key: "profiling", label: "cProfile / line_profiler", category: "architecture", featuredInWorld: false, inCv: false },
  { key: "e2ee", label: "E2EE / Bluetooth Mesh", category: "architecture", featuredInWorld: false, inCv: false },
] as const satisfies readonly StackItem[];

export type StackKey = (typeof stackEntries)[number]["key"];

export const stackItems: readonly StackItem<StackKey>[] = stackEntries;

export const stackByKey: Record<StackKey, StackItem<StackKey>> = stackEntries.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<StackKey, StackItem<StackKey>>
);
