import { leaveWindow } from "./leave";

describe("leaveWindow", () => {
  it("runs from the start of the first day to the start of the day after the last", () => {
    expect(leaveWindow("2026-12-01", "2026-12-03")).toEqual({ from: "2026-12-01T00:00:00+05:30", to: "2026-12-03T18:30:00.000Z" });
  });
  it("is a single day when no last day is given", () => {
    expect(leaveWindow("2026-12-01", "")).toEqual({ from: "2026-12-01T00:00:00+05:30", to: "2026-12-01T18:30:00.000Z" });
  });
  it("needs a first day", () => {
    expect(leaveWindow("", "2026-12-03")).toBeNull();
  });
});
