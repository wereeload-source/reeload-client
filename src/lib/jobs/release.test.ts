import { describe, expect, it } from "vitest";
import { nobodyNote, releaseBanner } from "./release";

const declined = { reelmaker: "Vikram Nair", status: "declined", reason: "Cannot travel that evening", at: "2026-12-14T03:35:00Z" };
const moved = {
  reelmaker: "Sana Sheikh",
  status: "cancelled",
  reason: "Rescheduled: reelmaker not free at the new time",
  at: "2026-12-14T05:00:00Z",
  moved_from: "2026-12-16T05:30:00Z",
  moved_to: "2026-12-19T05:30:00Z",
};

describe("why a job has nobody", () => {
  it("says who declined and why", () => {
    expect(releaseBanner(declined)).toBe(
      "Vikram Nair declined this shoot: “Cannot travel that evening.” The time is free again. Assign another reelmaker.",
    );
    expect(nobodyNote(declined)).toBe("No reelmaker. Vikram Nair declined on 14 Dec.");
  });

  it("says where a rescheduled shoot moved", () => {
    expect(releaseBanner(moved)).toBe(
      "Sales moved this shoot from 16 Dec to 19 Dec. Sana Sheikh is not free at the new time, so it needs a reelmaker.",
    );
    expect(nobodyNote(moved)).toBe("No reelmaker for the new time yet.");
  });

  it("keeps quiet after a plain reassignment", () => {
    expect(releaseBanner({ ...declined, status: "cancelled", reason: "Reassigned" })).toBeNull();
  });
});
