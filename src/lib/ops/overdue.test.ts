import { dueRule, lateness } from "./overdue";

const row = {
  ends_at: "2026-12-12T12:30:00Z",
  raw_due: "2026-12-13T12:30:00Z",
  edited_due: "2026-12-15T12:30:00Z",
  raw_overdue: true,
  edited_overdue: false,
};
const now = Date.parse("2026-12-14T05:30:00Z");

describe("late uploads", () => {
  it("says what is missing and how late it is", () => {
    expect(lateness(row, now)).toEqual({ missing: "Raw files", due: row.raw_due, late: "17 h" });
    expect(lateness({ ...row, edited_overdue: true }, Date.parse("2026-12-20T00:00:00Z")).late).toBe("6 days");
  });

  it("states the rules from the due times", () => {
    expect(dueRule(row)).toBe("Raw files are due 24 hours after the shoot, edited reels within 3 days");
    expect(dueRule(undefined)).toBe("Raw files and edited reels past their due time");
  });
});
