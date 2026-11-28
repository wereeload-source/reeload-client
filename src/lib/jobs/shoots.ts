import { type Job, liveAssignment } from "@/lib/types";

/** Shoots that are still on (not cancelled, with a start time), earliest first. */
export function todaysShoots(jobs: Job[]): Job[] {
  return jobs.filter((j) => j.starts_at && j.status !== "cancelled").sort((a, b) => a.starts_at!.localeCompare(b.starts_at!));
}

/** How many of the shoots have a reelmaker who accepted, and how many are still waiting for an answer. */
export function shootCounts(shoots: Job[]): { accepted: number; awaiting: number } {
  return {
    accepted: shoots.filter((j) => liveAssignment(j)?.status === "accepted").length,
    awaiting: shoots.filter((j) => liveAssignment(j)?.status === "pending").length,
  };
}
