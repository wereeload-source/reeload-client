import { istInstant } from "@/lib/format";

/**
 * Leave covers whole days, India time: from the start of the first day up to (not including) the day
 * after the last. The last day is optional (one-day leave). Null when no first day was given.
 */
export function leaveWindow(firstDay: string, lastDay: string): { from: string; to: string } | null {
  const from = istInstant(firstDay, "00:00");
  const end = lastDay || firstDay;
  if (!from || !end) return null;
  return { from, to: new Date(new Date(`${end}T00:00:00+05:30`).getTime() + 86_400_000).toISOString() };
}

/** A leave's end is exclusive, so its last day is the moment just before. */
export const lastLeaveDay = (endsAt: string) => new Date(Date.parse(endsAt) - 1).toISOString();
