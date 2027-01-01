import type { L10n, StackCategory, StackItem } from "./schema";

export const stackCategoryLabels: Record<StackCategory, L10n> = {
  language: { fr: "Langages", en: "Languages" },
  backend: { fr: "Backend et API", en: "Backend and APIs" },
  database: { fr: "Bases de données et cache", en: "Databases and cache" },
  frontend: { fr: "Frontend", en: "Frontend" },
  devops: { fr: "Infrastructure et outillage", en: "Infrastructure and tooling" },
  architecture: { fr: "Sécurité et qualité", en: "Security and quality" },
};

const stackEntries = [
  { key: "python", label: "Python", category: "language", icon: "/stack/python.svg", featuredInWorld: true, inCv: true },
  { key: "typescript", label: "TypeScript", category: "language", icon: "/stack/typescript.svg", featuredInWorld: true, inCv: true },
  { key: "sql", label: "SQL", category: "language", icon: "/stack/sql.webp", featuredInWorld: false, inCv: true },
  { key: "bash", label: "Bash", category: "language", icon: "/stack/bash.svg", featuredInWorld: false, inCv: true },
  { key: "dart", label: "Dart", category: "language", icon: "/stack/dart.svg", featuredInWorld: false, inCv: false },
  { key: "java", label: "Java", category: "language", icon: "/stack/java.svg", featuredInWorld: false, inCv: false },

  { key: "fastapi", label: "FastAPI", category: "backend", icon: "/stack/fastapi.svg", featuredInWorld: true, inCv: true },
  { key: "django", label: "Django", category: "backend", icon: "/stack/django.svg", featuredInWorld: true, inCv: true },
  { key: "django-ninja", label: "Django Ninja", category: "backend", featuredInWorld: false, inCv: true },
  { key: "django-channels", label: "Django Channels", category: "backend", featuredInWorld: false, inCv: false },
  { key: "nestjs", label: "NestJS", category: "backend", icon: "/stack/nestjs.svg", featuredInWorld: false, inCv: true },
  { key: "flask", label: "Flask", category: "backend", icon: "/stack/flask.svg", featuredInWorld: false, inCv: false },
  { key: "celery", label: "Celery", category: "backend", icon: "/stack/celery.svg", featuredInWorld: false, inCv: true },
  { key: "graphql", label: "GraphQL", category: "backend", icon: "/stack/graphql.svg", featuredInWorld: false, inCv: false },
  { key: "grpc", label: "gRPC", category: "backend", icon: "/stack/grpc.svg", featuredInWorld: false, inCv: false },
  { key: "websockets", label: "WebSockets", category: "backend", icon: "/stack/websockets.webp", featuredInWorld: false, inCv: true },
  { key: "pydantic", label: "Pydantic", category: "backend", icon: "/stack/pydantic.svg", featuredInWorld: false, inCv: false },

  { key: "postgresql", label: "PostgreSQL", category: "database", icon: "/stack/postgresql.svg", featuredInWorld: true, inCv: true },
  { key: "postgis", label: "PostGIS", category: "database", featuredInWorld: false, inCv: false },
  { key: "pgaudit", label: "pgAudit", category: "database", featuredInWorld: false, inCv: true },
  { key: "mysql", label: "MySQL", category: "database", icon: "/stack/mysql.svg", featuredInWorld: false, inCv: true },
  { key: "redis", label: "Redis", category: "database", icon: "/stack/redis.svg", featuredInWorld: true, inCv: true },
  { key: "neo4j", label: "Neo4j", category: "database", icon: "/stack/neo4j.svg", featuredInWorld: false, inCv: true },
  { key: "mongodb", label: "MongoDB", category: "database", icon: "/stack/mongodb.svg", featuredInWorld: false, inCv: true },
  { key: "prisma", label: "Prisma", category: "database", icon: "/stack/prisma.svg", featuredInWorld: false, inCv: false },
  { key: "sqlalchemy", label: "SQLAlchemy", category: "database", icon: "/stack/sqlalchemy.svg", featuredInWorld: false, inCv: true },
  { key: "duckdb", label: "DuckDB", category: "database", icon: "/stack/duckdb.svg", featuredInWorld: false, inCv: false },
  { key: "minio", label: "MinIO", category: "database", icon: "/stack/minio.svg", featuredInWorld: false, inCv: false },

  { key: "react", label: "React", category: "frontend", icon: "/stack/react.svg", featuredInWorld: true, inCv: true },
  { key: "nextjs", label: "Next.js", category: "frontend", icon: "/stack/nextjs.svg", featuredInWorld: true, inCv: true },
  { key: "vue", label: "Vue 3", category: "frontend", icon: "/stack/vue.svg", featuredInWorld: false, inCv: false },
  { key: "tailwind", label: "Tailwind CSS", category: "frontend", icon: "/stack/tailwind.svg", featuredInWorld: false, inCv: true },
  { key: "flutter", label: "Flutter", category: "frontend", icon: "/stack/flutter.svg", featuredInWorld: false, inCv: false },

  { key: "docker", label: "Docker", category: "devops", icon: "/stack/docker.svg", featuredInWorld: true, inCv: true },
  { key: "nginx", label: "Nginx", category: "devops", icon: "/stack/nginx.svg", featuredInWorld: false, inCv: true },
  { key: "ngrok", label: "ngrok", category: "devops", icon: "/stack/ngrok.svg", featuredInWorld: false, inCv: false },
  { key: "git", label: "Git", category: "devops", icon: "/stack/git.svg", featuredInWorld: false, inCv: true },
  { key: "github-actions", label: "GitHub Actions", category: "devops", icon: "/stack/github-actions.svg", featuredInWorld: false, inCv: true },
  { key: "linux", label: "Linux", category: "devops", icon: "/stack/linux.svg", featuredInWorld: false, inCv: true },
  { key: "sentry", label: "Sentry", category: "devops", icon: "/stack/sentry.svg", featuredInWorld: false, inCv: false },
  { key: "pytest", label: "pytest", category: "devops", icon: "/stack/pytest.svg", featuredInWorld: false, inCv: true },
  { key: "dbt", label: "dbt Core", category: "devops", icon: "/stack/dbt.svg", featuredInWorld: false, inCv: false },
  { key: "prefect", label: "Prefect", category: "devops", icon: "/stack/prefect.svg", featuredInWorld: false, inCv: false },
  { key: "xtrabackup", label: "Percona XtraBackup", category: "devops", featuredInWorld: false, inCv: false },

  { key: "ed25519", label: "Ed25519 / SHA-256", category: "architecture", featuredInWorld: false, inCv: true },
  { key: "clean-arch", label: "Clean Architecture / DDD", category: "architecture", featuredInWorld: false, inCv: true },
  { key: "tdd", label: "TDD", category: "architecture", featuredInWorld: false, inCv: true },
  { key: "trivy", label: "Trivy", category: "architecture", icon: "/stack/trivy.svg", featuredInWorld: false, inCv: false },
  { key: "gitleaks", label: "Gitleaks", category: "architecture", icon: "/stack/gitleaks.svg", featuredInWorld: false, inCv: false },
  { key: "ruff", label: "Ruff", category: "architecture", icon: "/stack/ruff.svg", featuredInWorld: false, inCv: false },
  { key: "sonarqube", label: "SonarQube", category: "architecture", icon: "/stack/sonarqube.svg", featuredInWorld: false, inCv: false },
  { key: "profiling", label: "cProfile / line_profiler", category: "architecture", featuredInWorld: false, inCv: false },
  { key: "e2ee", label: "E2EE (Ed25519 / X25519)", category: "architecture", featuredInWorld: false, inCv: false },
] as const satisfies readonly StackItem[];

export type StackKey = (typeof stackEntries)[number]["key"];

export const stackItems: readonly StackItem<StackKey>[] = stackEntries;

export const stackByKey: Record<StackKey, StackItem<StackKey>> = stackEntries.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<StackKey, StackItem<StackKey>>,
);
