/** The status tabs on the jobs list: "all" plus the statuses worth filtering by. */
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
