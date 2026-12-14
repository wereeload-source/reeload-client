import { shortDate } from "@/lib/format";
import type { LastRelease } from "@/lib/types";

const dropped = (reason: string | null) => reason?.match(/^Dropped out: (.*)$/)?.[1];
const rescheduled = (reason: string | null) => !!reason?.startsWith("Rescheduled");

/** The warning on a job that lost its reelmaker, saying who and why. Null when there is nothing to explain. */
export function releaseBanner(r: LastRelease): string | null {
  if (rescheduled(r.reason)) {
    const from = r.moved_from ? shortDate(r.moved_from) : null;
    const to = r.moved_to ? shortDate(r.moved_to) : null;
    const move = from && to && from !== to ? ` from ${from} to ${to}` : "";
    return `Sales moved this shoot${move}. ${r.reelmaker} is not free at the new time, so it needs a reelmaker.`;
  }
  const left = dropped(r.reason);
  if (r.status !== "declined" && left === undefined) return null;
  const said = r.status === "declined" ? r.reason : left;
  const what = r.status === "declined" ? "declined this shoot" : "dropped out";
  return `${r.reelmaker} ${what}${said ? `: “${said.replace(/[.\s]+$/, "")}.”` : "."} The time is free again. Assign another reelmaker.`;
}

/** The same fact in one line, for the assignment card. */
export function nobodyNote(r: LastRelease | null | undefined): string {
  if (!r) return "Nobody is booked yet.";
  if (rescheduled(r.reason)) return "No reelmaker for the new time yet.";
  const on = r.at ? ` on ${shortDate(r.at)}` : "";
  if (r.status === "declined") return `No reelmaker. ${r.reelmaker} declined${on}.`;
  if (dropped(r.reason) !== undefined) return `No reelmaker. ${r.reelmaker} dropped out${on}.`;
  return "Nobody is booked yet.";
}

/** Who should not be offered this shoot again, and why, for the note under the free list. */
export function leftNote(name: string, why: "declined" | "dropped" | "moved"): string {
  const reason = { declined: "declined this job", dropped: "dropped out of this job", moved: "not free at the new time" }[why];
  return `${name} (${reason})`;
}
