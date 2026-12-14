import { rangeBounds } from "./filters";

describe("shoot date ranges", () => {
  it("turns a choice into India-time bounds", () => {
    expect(rangeBounds("any", "2026-12-16")).toEqual({});
    expect(rangeBounds("week", "2026-12-16")).toEqual({ from: "2026-12-14T00:00:00+05:30", to: "2026-12-21T00:00:00+05:30" });
    expect(rangeBounds("month", "2026-12-16")).toEqual({ from: "2026-12-01T00:00:00+05:30", to: "2027-01-01T00:00:00+05:30" });
    expect(rangeBounds("next14", "2026-12-16")).toEqual({ from: "2026-12-16T00:00:00+05:30", to: "2026-12-30T00:00:00+05:30" });
  });
});
