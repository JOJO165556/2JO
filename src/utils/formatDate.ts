import type { Locale } from "../content";

/** Formats an ISO date ("2026-06-22"), month ("2026-09"), or year ("2024") per locale. */
export function formatDate(value: string, locale: Locale): string {
  const [year, month, day] = value.split("-");
  if (!year) return value;
  if (month && day) {
    return locale === "fr" ? `${day}/${month}/${year}` : `${year}-${month}-${day}`;
  }
  if (month) {
    return `${month}/${year}`;
  }
  return year;
}

/** Formats a start/end period range in the active locale. */
export function formatRange(
  start: string,
  end: string | undefined,
  locale: Locale,
  presentLabel: string,
): string {
  return `${formatDate(start, locale)} - ${end ? formatDate(end, locale) : presentLabel}`;
}
