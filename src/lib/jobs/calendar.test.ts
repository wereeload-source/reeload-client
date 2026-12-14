import { dayBounds, hourLabel, lanes, monthDays, onDay, shiftDay, shiftMonth, shootTone } from "./calendar";

describe("calendar", () => {
  it("moves India dates and months", () => {
    expect(shiftDay("2026-11-28", 14)).toBe("2026-12-12");
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
    expect(shiftMonth("2026-01", -1)).toBe("2025-12");
  });
  it("covers a month with whole Monday-to-Sunday weeks", () => {
    const days = monthDays("2026-12");
    expect(days[0]).toBe("2026-11-30");
    expect(days.at(-1)).toBe("2027-01-03");
    expect(days).toHaveLength(35);
  });
  it("colours a shoot by who has it", () => {
    const someone = [{ id: "r", full_name: "R", status: "pending" }];
    expect(shootTone({ status: "confirmed", reelmakers: [] })).toBe("bad");
    expect(shootTone({ status: "assigned", reelmakers: someone })).toBe("pend");
    expect(shootTone({ status: "reached", reelmakers: someone })).toBe("info");
    expect(shootTone({ status: "paid", reelmakers: someone })).toBe("ok");
  });
  it("stretches the day grid to fit early and late shoots", () => {
    expect(dayBounds([])).toEqual({ from: 8, to: 21 });
    expect(dayBounds([{ starts_at: "2026-12-15T00:30:00Z", duration_minutes: 60 }])).toEqual({ from: 6, to: 21 });
  });
  it("knows which days a leave touches", () => {
    const leave = { starts_at: "2026-12-14T18:30:00Z", ends_at: "2026-12-15T18:30:00Z" };
    expect(onDay(leave, "2026-12-15")).toBe(true);
    expect(onDay(leave, "2026-12-16")).toBe(false);
  });
  it("stacks overlapping shoots and writes short times", () => {
    const at = (hour: string) => ({ starts_at: `2026-12-15T${hour}:00Z`, duration_minutes: 120 });
    const { placed, count } = lanes([at("05:00"), at("04:00"), at("08:00")]);
    expect(placed.map((p) => p.lane)).toEqual([0, 1, 0]);
    expect(count).toBe(2);
    expect(hourLabel("2026-12-15T05:00:00Z")).toBe("10:30 AM");
  });
});
