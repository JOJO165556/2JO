import type { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
  size?: "card" | "modal";
}

/** Minimal dark phone bezel framing portrait mobile captures cleanly without cropping. */
export function PhoneFrame({ children, size = "card" }: PhoneFrameProps) {
  const containerClass =
    size === "modal"
      ? "flex w-full items-center justify-center px-4 py-6"
      : "flex aspect-[16/10] w-full items-center justify-center p-3";
  const frameClass = size === "modal" ? "h-[360px] sm:h-[420px]" : "h-full max-h-[196px]";

  return (
    <div className={containerClass} style={{ backgroundColor: "var(--bg-elev)" }}>
      <div
        className={`relative flex flex-col overflow-hidden rounded-[22px] border-2 p-[5px] ${frameClass} aspect-[9/19]`}
        style={{
          backgroundColor: "#0a0a09",
          borderColor: "rgb(255 255 255 / 0.22)",
          boxShadow: "0 12px 28px rgb(0 0 0 / 0.48)",
        }}
      >
        <div
          className="mx-auto mb-1 h-[4px] w-10 shrink-0 rounded-full"
          style={{ backgroundColor: "rgb(255 255 255 / 0.16)" }}
          aria-hidden="true"
        />
        <div className="relative flex-1 overflow-hidden rounded-[15px] bg-black">{children}</div>
      </div>
    </div>
  );
}
