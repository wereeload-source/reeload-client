import type { Job } from "@/lib/types";
import { groupByDay, shiftDay } from "./calendar";

const job = (id: string, starts_at: string | null, status = "confirmed") => ({ id, starts_at, status }) as unknown as Job;

describe("calendar days", () => {
  it("moves an India date forward and back", () => {
    expect(shiftDay("2026-11-28", 14)).toBe("2026-12-12");
    expect(shiftDay("2026-11-28", -14)).toBe("2026-11-14");
  });
  it("groups shoots by India day and leaves out drafts, leads and cancelled jobs", () => {
    const byDay = groupByDay([
      job("b", "2026-11-29T04:00:00Z"),
      job("a", "2026-11-28T04:00:00Z"),
      job("c", "2026-11-28T09:00:00Z"),
      job("d", "2026-11-28T09:00:00Z", "draft"),
      job("e", "2026-11-28T09:00:00Z", "cancelled"),
      job("f", null),
    ]);
    expect([...byDay.keys()]).toEqual(["2026-11-28", "2026-11-29"]);
    expect(byDay.get("2026-11-28")!.map((j) => j.id)).toEqual(["a", "c"]);
  });
});
