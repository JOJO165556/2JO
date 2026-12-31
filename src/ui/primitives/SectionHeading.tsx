interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

/** Consistent editorial heading paired with a monospace section number. */
export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <header className="mb-7 max-w-2xl sm:mb-10">
      <p className="mb-2 font-mono text-[0.8125rem] tracking-widest uppercase" style={{ color: "var(--accent)" }}>
        {index}
      </p>
      <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] leading-tight font-semibold tracking-tight">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 text-[0.9375rem] leading-relaxed sm:mt-3 sm:text-base" style={{ color: "var(--text-muted)" }}>
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
