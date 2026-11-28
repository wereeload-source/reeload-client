import { z } from "zod";

export const logCallSchema = z.object({
  name: z.string().trim().min(1, "Enter the client's name").max(120),
  phone: z.string().trim().max(24),
  outcome: z.enum(["spoken", "follow_up", "approved", "rejected"]).catch("spoken"),
  note: z.string().trim().max(500),
});
