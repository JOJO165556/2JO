import { useState } from "react";
import {
  stackCategoryLabels,
  stackItems,
  type L10n,
  type StackCategory,
  type StackItem,
  type StackKey,
} from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";
import { SectionHeading } from "../primitives/SectionHeading";
import { MechanicalGearTrain } from "../primitives/MechanicalGearTrain";

const labels: Record<"title" | "subtitle", L10n> = {
  title: { fr: "Stack technique", en: "Technical stack" },
  subtitle: {
    fr: "Outils et technologies utilisés dans mes projets. Survolez ou touchez un logo pour afficher son nom.",
    en: "Tools and technologies used across my projects. Hover or tap a logo to display its name.",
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

/** Categorized stack displaying only tools with official SVG/WebP logos and hover/tap tooltips. */
export function StackSection() {
  const locale = usePortfolioStore((s) => s.locale);
  const [activeKey, setActiveKey] = useState<StackKey | null>(null);

  const renderLogo = (item: StackItem<StackKey>) => {
    const isActive = activeKey === item.key;
    return (
      <li key={item.key} className="relative">
        <button
          type="button"
          onMouseEnter={() => setActiveKey(item.key)}
          onMouseLeave={() => setActiveKey((prev) => (prev === item.key ? null : prev))}
          onFocus={() => setActiveKey(item.key)}
          onBlur={() => setActiveKey((prev) => (prev === item.key ? null : prev))}
          onClick={() => setActiveKey((prev) => (prev === item.key ? null : item.key))}
          aria-label={item.label}
          title={item.label}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-[var(--radius)] border transition-colors"
          style={{
            borderColor: isActive ? "var(--accent)" : "var(--border)",
            backgroundColor: isActive ? "var(--surface-2)" : "var(--bg-elev)",
            transitionDuration: "var(--t-fast)",
          }}
        >
          <img
            src={item.icon}
            alt=""
            width={24}
            height={24}
            loading="lazy"
            className="h-6 w-6 object-contain"
            aria-hidden="true"
          />
        </button>

        {isActive ? (
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-[6px] border px-2 py-1 font-mono text-xs whitespace-nowrap"
            style={{
              borderColor: "var(--accent)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              boxShadow: "var(--shadow)",
            }}
          >
            {item.label}
          </span>
        ) : null}
      </li>
    );
  };

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div
        className="relative overflow-hidden rounded-[var(--radius)] border p-5 sm:p-8 lg:p-10"
        style={{ borderColor: "var(--border)", backgroundColor: "rgb(21 21 19 / 0.88)" }}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0 max-w-xl">
            <SectionHeading
              index="03"
              title={labels.title[locale]}
              subtitle={labels.subtitle[locale]}
            />
          </div>
          <MechanicalGearTrain />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categoryOrder.map((category) => {
            const withIcons = stackItems.filter(
              (item) => item.category === category && Boolean(item.icon),
            );
            if (withIcons.length === 0) return null;

            return (
              <div
                key={category}
                className="flex h-full min-w-0 flex-col rounded-[var(--radius)] border p-5 sm:p-6"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <h3
                  className="mb-4 font-mono text-[0.8125rem] tracking-widest uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  {stackCategoryLabels[category][locale]}
                </h3>

                <ul className="flex flex-wrap gap-2.5">{withIcons.map(renderLogo)}</ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
