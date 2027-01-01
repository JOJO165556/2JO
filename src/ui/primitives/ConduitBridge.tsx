import type { ReactNode } from "react";

interface ConduitBridgeProps {
  label: string;
  children?: ReactNode;
}

/** Fine vertical brass data flux conduit linking consecutive architectural sections. */
export function ConduitBridge({ label }: ConduitBridgeProps) {
  return (
    <div
      className="mx-auto flex max-w-6xl flex-col items-center py-4 sm:py-5"
      aria-hidden="true"
    >
      <div className="conduit-track relative h-10 w-[2px] overflow-hidden rounded-full sm:h-12">
        <span className="conduit-pulse absolute top-0 left-0 h-5 w-full rounded-full" />
      </div>
      <span
        className="mt-1.5 font-mono text-[11px] tracking-widest uppercase"
        style={{ color: "var(--text-muted)" }}
      >
        {label}
      </span>
    </div>
  );
}
