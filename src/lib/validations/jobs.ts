import { z } from "zod";

/** "₹ 5,400" typed in a box becomes 5400. */
const rupees = (empty: string) =>
  z
    .string()
    .transform((v) => Number(v.replace(/[,₹\s]/g, "")))
    .pipe(z.number(empty).refine(Number.isFinite, empty));

const amount = rupees("Enter the amount in rupees").pipe(z.number().positive("Enter an amount above zero"));
const method = z.enum(["upi", "bank_transfer", "cash"]).catch("upi");

export const advanceSchema = z.object({ amount, method, reference: z.string().trim().max(120) });

export const priceChangeSchema = z.object({
  delta: rupees("Enter the change in rupees, for example -500").pipe(z.number().refine((n) => n !== 0, "Enter a change other than zero")),
  reason: z.string().trim().min(3, "Give a reason").max(300),
});

export const extraTimeSchema = z.object({
  minutes: z
    .string()
    .transform(Number)
    .pipe(z.number().int("Enter whole minutes").min(1, "Enter at least 1 minute").max(1440, "That is more than a day")),
  note: z.string().trim().max(300),
});

export const chargeSchema = z.object({ amount });

export const sendBackSchema = z.object({ note: z.string().trim().min(5, "Tell the reelmaker what to fix").max(500) });
export const releaseCheckinSchema = z.object({ reason: z.string().trim().min(5, "Write a reason").max(300) });
