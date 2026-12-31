import type { ReactNode } from "react";

interface MirrorLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}

/** Frosted glass link with a diagonal hover sheen. Reserved for 3 to 5 primary CTAs. */
export function MirrorLink({ href, children, external = false, className = "" }: MirrorLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`btn-mirror text-sm font-medium ${className}`}
    >
      {children}
    </a>
  );
}

interface MirrorButtonProps {
  onClick: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}

/** Frosted glass button variant for JS-assembled actions such as mailto links. */
export function MirrorButton({
  onClick,
  children,
  className = "",
  type = "button",
}: MirrorButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn-mirror cursor-pointer text-sm font-medium ${className}`}
    >
      {children}
    </button>
  );
}
