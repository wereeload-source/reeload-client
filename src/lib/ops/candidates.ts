import { leftNote } from "@/lib/jobs/release";
import type { Candidate, LastRelease } from "@/lib/types";

/** Why someone is named under the free list rather than just counted. */
export function namedReason(c: Candidate, last?: LastRelease | null): "declined" | "dropped" | "moved" | null {
  if (c.left_this_job) return c.left_this_job;
  const movedAway = last?.reason?.startsWith("Rescheduled") && last.reelmaker === c.full_name;
  return movedAway && c.availability !== "free" ? "moved" : null;
}

/**
 * The people a shoot can be offered to, and one line about everyone else: whoever said no to this job
 * is named, the booked and the absent are only counted.
 */
export function splitCandidates(all: Candidate[], last?: LastRelease | null) {
  const free: Candidate[] = [];
  const named: string[] = [];
  let others = 0;
  for (const c of all) {
    const why = namedReason(c, last);
    if (why) named.push(leftNote(c.full_name, why));
    else if (c.availability === "free") free.push(c);
    else others += 1;
  }
  const rest = others === 1 ? "1 reelmaker who is booked or on leave" : `${others} reelmakers who are booked or on leave`;
  const note = named.length
    ? `Not listed: ${named.join(", ")}${others ? " and reelmakers who are booked or on leave" : ""}.`
    : others
      ? `Not listed: ${rest}.`
      : null;
  return { free, note };
}
