import { z } from "zod";
import { mobileDigits } from "@/lib/sales/phone";

const mobile = z.string().trim().transform(mobileDigits).pipe(z.string().length(10, "Enter a 10-digit mobile number"));
const link = z
  .string()
  .trim()
  .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v))
  .refine((v) => !v || URL.canParse(v), "Paste the full Google Maps link");

export const contactSchema = z.object({
  phone: mobile,
  name: z.string().trim().min(1, "Enter the client's name").max(120),
  city: z.string().trim().max(80),
  outcome: z.enum(["spoken", "follow_up", "approved", "rejected"]).catch("spoken"),
  note: z.string().trim().max(500),
});

export const clientSchema = z.object({
  name: z.string().trim().min(1, "Enter the client or business name").max(120),
  contact_name: z.string().trim().max(120),
  phone: mobile,
  whatsapp: mobile,
  city: z.string().trim().min(1, "Choose the city").max(80),
  address: z.string().trim().max(300),
  maps_url: link,
});
