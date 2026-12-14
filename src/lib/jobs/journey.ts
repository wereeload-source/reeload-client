import { dateClock, shortDate } from "@/lib/format";
import type { Deadlines, JobStatus, UploadRow } from "@/lib/types";

const STAGES: { id: JobStatus; label: string }[] = [
  { id: "lead", label: "Lead" },
  { id: "confirmed", label: "Confirmed" },
  { id: "assigned", label: "Assigned" },
  { id: "accepted", label: "Accepted" },
  { id: "reached", label: "Reached" },
  { id: "uploaded", label: "Uploaded" },
  { id: "released", label: "Released" },
  { id: "paid", label: "Paid" },
  { id: "delivered", label: "Delivered" },
  { id: "closed", label: "Closed" },
];

/** The steps a job goes through: finished ones ticked with their date, the next one ringed. */
export function journey(status: JobStatus, createdAt: string, reached: Partial<Record<JobStatus, string>>) {
  const at = STAGES.findIndex((s) => s.id === (status === "draft" ? "lead" : status));
  return STAGES.map((stage, i) => {
    const when = stage.id === "lead" ? createdAt : reached[stage.id];
    const state = i <= at ? ("done" as const) : i === at + 1 ? ("current" as const) : ("todo" as const);
    return { id: stage.id, label: stage.label, state, note: state === "done" && when ? shortDate(when) : undefined };
  });
}

/** "Met · 14 Dec, 9:40 AM", "Due 15 Dec, 6:00 AM" or "Overdue since …" for one kind of upload. */
export function deadline(due: string, uploads: Pick<UploadRow, "created_at">[], now: Date = new Date()) {
  const first = uploads.map((u) => u.created_at).sort((a, b) => Date.parse(a) - Date.parse(b))[0];
  if (first) {
    const late = Date.parse(first) > Date.parse(due);
    return { text: `${late ? "Late" : "Met"} · ${dateClock(first)}`, tone: late ? ("warn" as const) : ("ok" as const) };
  }
  return Date.parse(due) < now.getTime()
    ? { text: `Overdue since ${dateClock(due)}`, tone: "bad" as const }
    : { text: `Due ${dateClock(due)}`, tone: "neutral" as const };
}

/** The upload rules as words, worked out from the job's own due times. */
export function deadlineLabels(endsAt: string, d: Pick<Deadlines, "raw_due" | "edited_due">) {
  const hours = Math.round((Date.parse(d.raw_due) - Date.parse(endsAt)) / 3_600_000);
  const days = Math.round((Date.parse(d.edited_due) - Date.parse(endsAt)) / 86_400_000);
  return { raw: `Raw (${hours} h)`, edited: `Edited (${days} ${days === 1 ? "day" : "days"})` };
}
