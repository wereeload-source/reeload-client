import { z } from "zod";

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Enter your email or phone number"),
  password: z.string().min(1, "Enter your password"),
});

export const changePasswordSchema = z
  .object({
    current: z.string().min(1, "Enter your current password"),
    next: z.string().min(8, "Use at least 8 characters for the new password."),
    again: z.string(),
  })
  .refine((v) => v.next === v.again, { message: "The two new passwords are not the same.", path: ["again"] });

/** A person types an email or a phone number in one box: the API wants to know which. */
export const loginTypeOf = (identifier: string): "EMAIL_PASSWORD" | "PHONE_PASSWORD" =>
  identifier.includes("@") ? "EMAIL_PASSWORD" : "PHONE_PASSWORD";
