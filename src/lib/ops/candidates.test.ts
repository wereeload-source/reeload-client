import { busyNote } from "./candidates";

describe("why a reelmaker is not listed", () => {
  it("names leave and the clashing booking", () => {
    expect(busyNote({ full_name: "Meera", availability: "leave" })).toBe("Meera (on leave)");
    expect(busyNote({ full_name: "Ravi", availability: "busy", busy_from: "2026-12-15T03:30:00Z", busy_to: "2026-12-15T07:30:00Z" })).toBe(
      "Ravi (booked 9:00 AM – 1:00 PM)",
    );
  });
});
