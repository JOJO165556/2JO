import {
  stackCategoryLabels,
  stackItems,
  type L10n,
  type StackCategory,
} from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { SectionHeading } from "../primitives/SectionHeading";

const labels: Record<"title" | "subtitle", L10n> = {
  title: { fr: "Stack technique", en: "Technical stack" },
  subtitle: {
    fr: "Technologies pratiquées dans mes projets, organisées par couche logicielle. La version 3D s'appuiera sur cette même liste.",
    en: "Technologies used across my projects, grouped by layer. The 3D overlay will read from this same list.",
  },
};

const categoryOrder: StackCategory[] = [
  "language",
  "backend",
  "database",
  "frontend",
  "devops",
  "architecture",
];

/** Categorized DOM stack overview serving as the accessible source alongside the 3D scene. */
export function StackSection() {
  const locale = usePortfolioStore((s) => s.locale);

  return (
    <section
      id="stack"
      className="border-t py-14 sm:py-20 lg:py-24"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elev)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          title={labels.title[locale]}
          subtitle={labels.subtitle[locale]}
        />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categoryOrder.map((category) => {
            const items = stackItems.filter((item) => item.category === category);
            return (
              <div
                key={category}
                className="rounded-[var(--radius)] border p-5 sm:p-6"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <h3 className="mb-4 font-mono text-[0.8125rem] tracking-widest uppercase" style={{ color: "var(--accent)" }}>
                  {stackCategoryLabels[category][locale]}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="rounded-[var(--radius)] border px-3 py-1.5 font-mono text-[0.8125rem]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-elev)",
                        color: "var(--text)",
                      }}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
