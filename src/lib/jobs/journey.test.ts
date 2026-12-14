import { deadline, deadlineLabels, journey } from "./journey";

describe("job journey", () => {
  it("ticks finished steps and rings the next one", () => {
    const steps = journey("accepted", "2026-12-09T05:00:00Z", { confirmed: "2026-12-10T05:00:00Z" });
    expect(steps[0]).toMatchObject({ state: "done", note: "09 Dec" });
    expect(steps.find((s) => s.id === "accepted")?.state).toBe("done");
    expect(steps.find((s) => s.id === "reached")?.state).toBe("current");
    expect(steps.find((s) => s.id === "uploaded")?.state).toBe("todo");
  });
  it("treats a draft as a lead", () => {
    expect(journey("draft", "2026-12-09T05:00:00Z", {})[1].state).toBe("current");
  });
  it("says whether an upload deadline was met", () => {
    const due = "2026-12-15T02:30:00Z";
    expect(deadline(due, [{ created_at: "2026-12-14T04:10:00Z" }]).tone).toBe("ok");
    expect(deadline(due, [], new Date("2026-12-16T00:00:00Z")).tone).toBe("bad");
    expect(deadline(due, [], new Date("2026-12-14T00:00:00Z")).tone).toBe("neutral");
    expect(deadlineLabels("2026-12-14T02:30:00Z", { raw_due: due, edited_due: "2026-12-17T02:30:00Z" })).toEqual({
      raw: "Raw (24 h)",
      edited: "Edited (3 days)",
    });
  });
});
