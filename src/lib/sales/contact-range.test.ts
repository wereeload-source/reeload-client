import { contactDays } from "./contact-range";

describe("contactDays", () => {
  it("turns each range into a last day and a length", () => {
    expect(contactDays("today", "2026-12-14")).toEqual({ date: "2026-12-14", days: 1 });
    expect(contactDays("yesterday", "2026-12-01")).toEqual({ date: "2026-11-30", days: 1 });
    expect(contactDays("week", "2026-12-14")).toEqual({ date: "2026-12-14", days: 7 });
    expect(contactDays("month", "2026-12-14")).toEqual({ date: "2026-12-14", days: 14 });
  });
});
