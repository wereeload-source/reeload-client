import { timeRange } from "@/lib/format";
import type { Candidate } from "@/lib/types";

/** Why someone is not offered for a shoot: "Ravi (booked 9:00 AM – 1:00 PM)" or "Meera (on leave)". */
export function busyNote(c: Pick<Candidate, "full_name" | "availability" | "busy_from" | "busy_to">): string {
  if (c.availability === "leave") return `${c.full_name} (on leave)`;
  if (!c.busy_from || !c.busy_to) return `${c.full_name} (booked)`;
  const minutes = Math.round((Date.parse(c.busy_to) - Date.parse(c.busy_from)) / 60_000);
  return `${c.full_name} (booked ${timeRange(c.busy_from, minutes)})`;
}
