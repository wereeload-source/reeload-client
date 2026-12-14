import type { Candidate } from "@/lib/types";
import { splitCandidates } from "./candidates";

const person = (name: string, availability: Candidate["availability"], extra: Partial<Candidate> = {}): Candidate => ({
  id: name,
  full_name: name,
  phone: null,
  kind: "full_time",
  base_city: "Hyderabad",
  same_city: true,
  availability,
  shoots_next7_days: 0,
  ...extra,
});

describe("who can take a shoot", () => {
  it("counts the booked and the absent", () => {
    const { free, note } = splitCandidates([person("Ravi", "free"), person("Meera", "leave"), person("Arjun", "busy")]);
    expect(free.map((c) => c.full_name)).toEqual(["Ravi"]);
    expect(note).toBe("Not listed: 2 reelmakers who are booked or on leave.");
  });

  it("names whoever declined, even when they are free", () => {
    const { free, note } = splitCandidates([person("Vikram", "free", { left_this_job: "declined" }), person("Meera", "leave")]);
    expect(free).toEqual([]);
    expect(note).toBe("Not listed: Vikram (declined this job) and reelmakers who are booked or on leave.");
  });

  it("names the reelmaker a new time does not suit", () => {
    const last = { reelmaker: "Sana", status: "cancelled", reason: "Rescheduled: reelmaker not free at the new time", at: null };
    expect(splitCandidates([person("Sana", "busy")], last).note).toBe("Not listed: Sana (not free at the new time).");
    expect(splitCandidates([person("Sana", "free")], last).free).toHaveLength(1);
  });
});
