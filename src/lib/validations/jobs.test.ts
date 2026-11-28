import { advanceSchema, chargeSchema, extraTimeSchema, priceChangeSchema, releaseCheckinSchema, sendBackSchema } from "./jobs";

describe("money boxes", () => {
  it("reads rupees typed with commas and a rupee sign", () => {
    expect(advanceSchema.parse({ amount: "₹ 5,400", method: "upi", reference: "" }).amount).toBe(5400);
    expect(chargeSchema.safeParse({ amount: "abc" }).success).toBe(false);
    expect(chargeSchema.safeParse({ amount: "0" }).success).toBe(false);
  });
  it("falls back to UPI for an unknown method", () => {
    expect(advanceSchema.parse({ amount: "100", method: "cheque", reference: "" }).method).toBe("upi");
  });
  it("accepts a price drop but not zero, and wants a reason", () => {
    expect(priceChangeSchema.parse({ delta: "-500", reason: "discount" }).delta).toBe(-500);
    expect(priceChangeSchema.safeParse({ delta: "0", reason: "discount" }).success).toBe(false);
    expect(priceChangeSchema.safeParse({ delta: "500", reason: "x" }).success).toBe(false);
  });
});

describe("other job forms", () => {
  it("checks extra minutes", () => {
    expect(extraTimeSchema.safeParse({ minutes: "30", note: "" }).success).toBe(true);
    expect(extraTimeSchema.safeParse({ minutes: "0", note: "" }).success).toBe(false);
    expect(extraTimeSchema.safeParse({ minutes: "1.5", note: "" }).success).toBe(false);
    expect(extraTimeSchema.safeParse({ minutes: "2000", note: "" }).success).toBe(false);
  });
  it("wants a real note or reason", () => {
    expect(sendBackSchema.safeParse({ note: "no" }).success).toBe(false);
    expect(releaseCheckinSchema.safeParse({ reason: "Client unreachable" }).success).toBe(true);
  });
});
