import { istDate } from "@/lib/format";
import type { CheckinState, Shoot } from "@/lib/types";

/** Requests and accepted shoots, earliest first (declined and given-back ones are not shown). */
export function upcomingShoots(all: Shoot[]): Shoot[] {
  return all
    .filter((s) => s.assignment_status === "pending" || s.assignment_status === "accepted")
    .sort((a, b) => (a.starts_at ?? "").localeCompare(b.starts_at ?? ""));
}

/** Accepted shoots that fall in one India month ("2026-11"). */
export const acceptedInMonth = (shoots: Shoot[], month: string): Shoot[] =>
  shoots.filter((s) => s.assignment_status === "accepted" && s.starts_at && istDate(new Date(s.starts_at)).startsWith(month));

export type Stage = "start" | "otp" | "photos" | "upload";

/** Where the check-in flow opens, from how far the check-in has got. */
export const STAGE: Record<CheckinState["step"], Stage> = { not_started: "start", code_sent: "otp", photos: "photos", done: "upload" };
