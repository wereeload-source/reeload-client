export const CONTACT_RANGES = [
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "week", label: "Last 7 days" },
  { id: "month", label: "This month" },
] as const;

export type ContactRange = (typeof CONTACT_RANGES)[number]["id"];

export const CONTACT_RANGE_IDS = CONTACT_RANGES.map((r) => r.id);

const dayBefore = (day: string) => new Date(Date.parse(`${day}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);

/** The API's last day and number of days for a range, given today's IST date. */
export function contactDays(range: ContactRange, today: string): { date: string; days: number } {
  if (range === "yesterday") return { date: dayBefore(today), days: 1 };
  if (range === "week") return { date: today, days: 7 };
  if (range === "month") return { date: today, days: Number(today.slice(8)) };
  return { date: today, days: 1 };
}
