import type { Shoot } from "@/lib/types";
import { acceptedInMonth, STAGE, upcomingShoots } from "./shoots";

const shoot = (id: string, status: string, starts_at: string | null) =>
  ({ job_id: id, assignment_status: status, starts_at }) as unknown as Shoot;

describe("upcomingShoots", () => {
  it("keeps requests and accepted shoots, earliest first", () => {
    const list = [
      shoot("b", "accepted", "2026-12-05T04:00:00Z"),
      shoot("x", "declined", "2026-12-01T04:00:00Z"),
      shoot("a", "pending", "2026-12-03T04:00:00Z"),
    ];
    expect(upcomingShoots(list).map((s) => s.job_id)).toEqual(["a", "b"]);
  });
});

describe("acceptedInMonth", () => {
  it("keeps accepted shoots of that India month only", () => {
    const list = [
      shoot("a", "accepted", "2026-11-10T04:00:00Z"),
      shoot("b", "accepted", "2026-12-01T04:00:00Z"),
      shoot("c", "pending", "2026-11-12T04:00:00Z"),
    ];
    expect(acceptedInMonth(list, "2026-11").map((s) => s.job_id)).toEqual(["a"]);
  });
});

describe("check-in stage", () => {
  it("opens where the check-in stopped", () => {
    expect(STAGE.not_started).toBe("start");
    expect(STAGE.done).toBe("upload");
  });
});
