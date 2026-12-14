import { statusLabel } from "@/lib/format";
import type { FilesState, JobStatus } from "@/lib/types";

/** The colours a status pill can take. */
export type Tone = "ok" | "info" | "warn" | "bad" | "neutral" | "pend" | "crit" | "brand";

const STATUS_TONE: Record<JobStatus, Tone> = {
  lead: "neutral",
  draft: "neutral",
  confirmed: "brand",
  assigned: "pend",
  accepted: "pend",
  reached: "pend",
  uploaded: "info",
  released: "info",
  paid: "ok",
  delivered: "ok",
  closed: "neutral",
  cancelled: "bad",
};

export const jobTone = (status: string): Tone => STATUS_TONE[status as JobStatus] ?? "neutral";
export const jobStatusText = (status: string) => statusLabel(status);

/** The "Files" column on the job list. */
export function filesText(state: FilesState | undefined): { text: string; late: boolean } {
  if (!state) return { text: "—", late: false };
  switch (state.kind) {
    case "raw_late":
      return { text: `Raw · ${state.hours_late} h late`, late: true };
    case "edited_late":
      return { text: `Edited · ${state.hours_late} h late`, late: true };
    case "checkin_waiting":
      return { text: "Check-in waiting", late: false };
    case "ready_for_review":
      return { text: "Ready for review", late: false };
    case "link_not_sent":
      return { text: "Link not sent", late: false };
  }
}
