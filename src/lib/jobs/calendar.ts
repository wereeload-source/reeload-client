import { istDate } from "@/lib/format";
import type { Job } from "@/lib/types";

/** The calendar shows two weeks at a time. */
export const CALENDAR_DAYS = 14;

/** Leads, drafts and cancelled jobs are not on the calendar. */
const HIDDEN = new Set(["cancelled", "lead", "draft"]);

/** A YYYY-MM-DD India date moved by some days. */
export const shiftDay = (date: string, days: number): string =>
  istDate(new Date(new Date(`${date}T12:00:00+05:30`).getTime() + days * 86_400_000));

/** The jobs on the calendar grouped by India day, earliest first. */
export function groupByDay(jobs: Job[]): Map<string, Job[]> {
  const shown = jobs.filter((j) => j.starts_at && !HIDDEN.has(j.status)).sort((a, b) => a.starts_at!.localeCompare(b.starts_at!));
  return Map.groupBy(shown, (j) => istDate(new Date(j.starts_at!)));
}
