import { z } from "zod";

const password = z.string().min(8, "Use at least 8 characters").max(200);

export const createUserSchema = z
  .object({
    full_name: z.string().trim().min(1, "Enter the full name").max(120),
    email: z.string().trim().email("Enter a valid email").max(200),
    phone: z.string().trim().max(20),
    password,
    role: z.enum(["admin", "sales", "ops", "accounts", "reelmaker"]),
    kind: z.enum(["full_time", "freelance"]).catch("full_time"),
    base_city: z.string().trim(),
  })
  .refine((u) => u.role !== "reelmaker" || u.base_city.length > 0, { message: "Enter the reelmaker's base city", path: ["base_city"] });

export const newPasswordSchema = z.object({ password });
