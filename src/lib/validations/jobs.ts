import { z } from "zod";

/** "₹ 5,400" typed in a box becomes 5400. */
const rupees = (empty: string) =>
  z
    .string()
    .transform((v) => Number(v.replace(/[,₹\s]/g, "")))
    .pipe(z.number(empty).refine(Number.isFinite, empty));

const amount = rupees("Enter the amount in rupees").pipe(z.number().positive("Enter an amount above zero"));
const method = z.enum(["upi", "bank_transfer", "cash"]).catch("upi");

export const advanceSchema = z
  .object({ amount, method, reference: z.string().trim().max(120), paid_on: z.string().min(1, "Pick the day it was paid") })
  .refine((v) => v.method === "cash" || v.reference, { path: ["reference"], message: "Enter the UTR or bank reference" });

/** The new agreed amount is typed; the API is sent the difference from the current one. */
export const priceChangeSchema = (current: number) =>
  z
    .object({ amount, reason: z.string().trim().min(3, "Give a reason").max(300) })
    .refine((v) => v.amount !== current, { path: ["amount"], message: "Enter an amount different from the current one" })
    .transform((v) => ({ delta: v.amount - current, reason: v.reason }));

export const rescheduleSchema = z
  .object({
    date: z.string().min(1, "Pick the new shoot date"),
    start: z.string().min(1, "Pick a start time"),
    end: z.string().min(1, "Pick an end time"),
    reason: z.string().trim().min(3, "Give a reason").max(300),
  })
  .refine((v) => v.end > v.start, { path: ["end"], message: "End time must be after the start time" });

export const extraTimeSchema = z
  .object({
    hours: z.coerce.number().int().min(0).max(23),
    minutes: z.coerce.number().int().min(0).max(59),
    note: z.string().trim().min(3, "Say why the shoot ran long").max(300),
  })
  .refine((v) => v.hours * 60 + v.minutes > 0, { path: ["minutes"], message: "Choose how much extra time" })
  .transform((v) => ({ minutes: v.hours * 60 + v.minutes, note: v.note }));

export const chargeSchema = z.object({ amount });

export const sendBackSchema = z.object({ note: z.string().trim().min(5, "Tell the reelmaker what to fix").max(500) });
export const releaseCheckinSchema = z.object({ reason: z.string().trim().min(5, "Write a reason").max(300) });
