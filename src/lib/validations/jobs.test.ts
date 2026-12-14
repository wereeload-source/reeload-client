import {
  advanceSchema,
  chargeSchema,
  extraTimeSchema,
  priceChangeSchema,
  releaseCheckinSchema,
  rescheduleSchema,
  sendBackSchema,
} from "./jobs";

describe("money boxes", () => {
  it("reads rupees typed with commas and a rupee sign", () => {
    expect(advanceSchema.parse({ amount: "₹ 5,400", method: "upi", reference: "4521", paid_on: "2026-12-13" }).amount).toBe(5400);
    expect(chargeSchema.safeParse({ amount: "abc" }).success).toBe(false);
    expect(chargeSchema.safeParse({ amount: "0" }).success).toBe(false);
  });
  it("falls back to UPI for an unknown method", () => {
    expect(advanceSchema.parse({ amount: "100", method: "cheque", reference: "r", paid_on: "2026-12-13" }).method).toBe("upi");
  });
  it("wants a reference for everything but cash", () => {
    expect(advanceSchema.safeParse({ amount: "100", method: "upi", reference: "", paid_on: "2026-12-13" }).success).toBe(false);
    expect(advanceSchema.safeParse({ amount: "100", method: "cash", reference: "", paid_on: "2026-12-13" }).success).toBe(true);
  });
  it("sends the difference from the current price, and wants a reason", () => {
    const schema = priceChangeSchema(18000);
    expect(schema.parse({ amount: "21,000", reason: "third reel" }).delta).toBe(3000);
    expect(schema.parse({ amount: "17500", reason: "discount" }).delta).toBe(-500);
    expect(schema.safeParse({ amount: "18000", reason: "discount" }).success).toBe(false);
    expect(schema.safeParse({ amount: "19000", reason: "x" }).success).toBe(false);
  });
});

describe("other job forms", () => {
  it("keeps the new slot in order", () => {
    const slot = { date: "2026-12-19", start: "09:00", end: "11:00", reason: "Launch moved" };
    expect(rescheduleSchema.safeParse(slot).success).toBe(true);
    expect(rescheduleSchema.safeParse({ ...slot, end: "08:00" }).success).toBe(false);
  });
  it("checks extra minutes", () => {
    expect(extraTimeSchema.parse({ hours: "1", minutes: "30", note: "Ran late" })).toEqual({ minutes: 90, note: "Ran late" });
    expect(extraTimeSchema.safeParse({ hours: "0", minutes: "0", note: "Ran late" }).success).toBe(false);
    expect(extraTimeSchema.safeParse({ hours: "1", minutes: "0", note: "" }).success).toBe(false);
  });
  it("wants a real note or reason", () => {
    expect(sendBackSchema.safeParse({ note: "no" }).success).toBe(false);
    expect(releaseCheckinSchema.safeParse({ reason: "Client unreachable" }).success).toBe(true);
  });
});
