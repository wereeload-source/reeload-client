import type { ReviewRow } from "@/lib/types";

type Late = Pick<ReviewRow, "raw_overdue" | "edited_overdue" | "raw_due" | "edited_due">;

/** What has not arrived, when it was first due and how late that is now. */
export function lateness(row: Late, now: number = Date.now()) {
  const missing = row.raw_overdue && row.edited_overdue ? "Raw and edited" : row.raw_overdue ? "Raw files" : "Edited reels";
  const due = row.raw_overdue ? row.raw_due : row.edited_due;
  const hours = Math.max(1, Math.floor((now - Date.parse(due)) / 3_600_000));
  return { missing, due, late: hours < 48 ? `${hours} h` : `${Math.floor(hours / 24)} days` };
}

/** The two upload rules in words, read off any row's due times. */
export function dueRule(row: Pick<ReviewRow, "ends_at" | "raw_due" | "edited_due"> | undefined): string {
  if (!row) return "Raw files and edited reels past their due time";
  const hours = Math.round((Date.parse(row.raw_due) - Date.parse(row.ends_at)) / 3_600_000);
  const days = Math.round((Date.parse(row.edited_due) - Date.parse(row.ends_at)) / 86_400_000);
  return `Raw files are due ${hours} hours after the shoot, edited reels within ${days} ${days === 1 ? "day" : "days"}`;
}
