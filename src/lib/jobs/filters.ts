import { istDate } from "@/lib/format";
import type { JobView } from "@/lib/types";
import { monthDays, shiftDay, shiftMonth } from "./calendar";

/** The status choices on the jobs list: "all" plus the statuses worth filtering by. */
export const JOB_FILTERS = [
  "all",
  "draft",
  "confirmed",
  "assigned",
  "accepted",
  "reached",
  "uploaded",
  "released",
  "paid",
  "cancelled",
] as const;
export type JobFilter = (typeof JOB_FILTERS)[number];

/** The saved views above the list, in the order shown. */
export const JOB_VIEWS: { id: JobView; label: string }[] = [
  { id: "all", label: "All jobs" },
  { id: "checkin_approval", label: "Check-in approval" },
  { id: "ready_for_review", label: "Ready for review" },
  { id: "overdue_uploads", label: "Overdue uploads" },
  { id: "link_not_sent", label: "Paid, link not sent" },
];
export const JOB_VIEW_IDS = JOB_VIEWS.map((v) => v.id);

export const DATE_RANGES = [
  { id: "any", label: "Any time" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
  { id: "next14", label: "Next 14 days" },
  { id: "past30", label: "Last 30 days" },
] as const;
export type DateRange = (typeof DATE_RANGES)[number]["id"];
export const DATE_RANGE_IDS = DATE_RANGES.map((r) => r.id);

const midnight = (date: string) => `${date}T00:00:00+05:30`;

/** The instants the API filters shoot starts by; `to` is not included. */
export function rangeBounds(range: DateRange, today: string = istDate()): { from?: string; to?: string } {
  if (range === "any") return {};
  if (range === "next14") return { from: midnight(today), to: midnight(shiftDay(today, 14)) };
  if (range === "past30") return { from: midnight(shiftDay(today, -30)), to: midnight(shiftDay(today, 1)) };
  if (range === "month") {
    const month = today.slice(0, 7);
    return { from: midnight(`${month}-01`), to: midnight(`${shiftMonth(month, 1)}-01`) };
  }
  const days = monthDays(today.slice(0, 7));
  const monday = days[days.indexOf(today) - (days.indexOf(today) % 7)];
  return { from: midnight(monday), to: midnight(shiftDay(monday, 7)) };
}

/** Sales' tabs. "Draft" and "Confirmed" are statuses; the other two are things waiting on a decision. */
export const SALES_VIEWS = [
  { id: "all", label: "All jobs" },
  { id: "draft", label: "Draft" },
  { id: "confirmed", label: "Confirmed" },
  { id: "pending_approval", label: "Pending approval" },
  { id: "extra_time", label: "Extra time to decide" },
] as const;
export const SALES_VIEW_IDS = SALES_VIEWS.map((v) => v.id);

/** What the list API is asked for under each Sales tab. */
export const salesView = (id: (typeof SALES_VIEWS)[number]["id"]): { view: JobView; status?: string } => {
  if (id === "draft") return { view: "all", status: "lead,draft" };
  if (id === "confirmed") return { view: "all", status: "confirmed" };
  return { view: id };
};

export const SORTS = [
  { id: "shoot_desc", label: "Shoot date (newest)" },
  { id: "shoot_asc", label: "Shoot date (oldest)" },
  { id: "created_desc", label: "Recently added" },
] as const;
export const SORT_IDS = SORTS.map((s) => s.id);
