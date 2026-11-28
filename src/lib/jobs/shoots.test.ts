import type { Job } from "@/lib/types";
import { shootCounts, todaysShoots } from "./shoots";

const job = (id: string, starts_at: string | null, status: string, who?: "accepted" | "pending"): Job =>
  ({
    id,
    starts_at,
    status,
    assignments: who ? [{ status: who, full_name: "Ravi", released_at: null }] : [],
  }) as unknown as Job;

describe("todaysShoots", () => {
  it("drops cancelled jobs and jobs with no time, and sorts earliest first", () => {
    const list = [
      job("c", "2026-11-28T09:00:00Z", "confirmed"),
      job("a", "2026-11-28T05:00:00Z", "accepted"),
      job("x", null, "confirmed"),
      job("z", "2026-11-28T06:00:00Z", "cancelled"),
    ];
    expect(todaysShoots(list).map((j) => j.id)).toEqual(["a", "c"]);
  });
});

describe("shootCounts", () => {
  it("counts accepted and waiting shoots", () => {
    const list = [
      job("1", "2026-11-28T05:00:00Z", "accepted", "accepted"),
      job("2", "2026-11-28T06:00:00Z", "assigned", "pending"),
      job("3", "2026-11-28T07:00:00Z", "confirmed"),
    ];
    expect(shootCounts(list)).toEqual({ accepted: 1, awaiting: 1 });
  });
});
