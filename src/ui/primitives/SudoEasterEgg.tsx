import { useEffect, useState } from "react";
import type { L10n } from "../../content";
import { usePortfolioStore } from "../../state/usePortfolioStore";

const toastCopy: L10n = {
  fr: "sudo: accès root refusé (bien essayé).",
  en: "sudo: root access denied (nice try).",
};

const TARGET_WORD = "sudo";

/** Global keyboard listener triggering a discreet debug toast when typing "sudo". */
export function SudoEasterEgg() {
  const locale = usePortfolioStore((s) => s.locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let buffer = "";
    let timer: number | null = null;

    const showToast = () => {
      setVisible(true);
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => setVisible(false), 3200);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "Escape") {
        setVisible(false);
        return;
      }

      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      buffer = (buffer + event.key.toLowerCase()).slice(-TARGET_WORD.length);
      if (buffer === TARGET_WORD) {
        buffer = "";
        showToast();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => setVisible(false)}
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 cursor-pointer rounded-[var(--radius)] border px-4 py-3 text-left font-mono text-xs transition-opacity"
      style={{
        borderColor: "var(--accent)",
        backgroundColor: "var(--surface)",
        color: "var(--text)",
        boxShadow: "var(--shadow)",
      }}
    >
      <span style={{ color: "var(--err)" }}>[403]</span> {toastCopy[locale]}
    </button>
  );
}
