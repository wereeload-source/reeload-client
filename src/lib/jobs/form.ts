import { z } from "zod";
import { istInstant } from "@/lib/format";
import { mobileDigits } from "@/lib/sales/phone";

const text = z.string().trim();
const required = (message: string) => text.min(1, message);
const mobile = text.transform(mobileDigits).pipe(z.string().length(10, "Enter a 10-digit mobile number"));
const link = text
  .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v))
  .refine((v) => !v || URL.canParse(v), "Paste the full Google Maps link");
const rupees = text
  .transform((v) => Number(v.replace(/[,₹\s]/g, "")))
  .pipe(z.number("Enter the agreed amount").positive("Enter the agreed amount"));

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

const details = {
  city: required("Choose the city"),
  area: text,
  date: required("Pick the shoot date"),
  start: required("Pick a start time"),
  end: required("Pick an end time"),
  address: required("Enter the address"),
  maps_url: link,
  onsite_name: text,
  onsite_phone: text.transform(mobileDigits).refine((v) => !v || v.length === 10, "Enter a 10-digit mobile number"),
  brief: required("Write what to shoot"),
  amount: rupees,
  consent: z.literal("on", "Consent is required to create a job."),
};
const client = { client: required("Enter the client's name"), phone: mobile, whatsapp: mobile };

const afterStart = {
  check: (v: { start: string; end: string }) => !v.start || !v.end || minutes(v.end) > minutes(v.start),
  params: { path: ["end"], message: "End time must be after the start time", when: () => true },
};

const createSchema = z.object({ ...client, ...details }).refine(afterStart.check, afterStart.params);
const editSchema = z.object(details).refine(afterStart.check, afterStart.params);

export type JobFormErrors = Partial<Record<keyof typeof client | keyof typeof details, string>>;

/** What the summary box calls each field. */
const NAMES: Record<keyof JobFormErrors, string> = {
  client: "client name",
  phone: "phone number",
  whatsapp: "WhatsApp number",
  city: "city",
  area: "area",
  date: "shoot date",
  start: "time window",
  end: "time window",
  address: "address",
  maps_url: "map link",
  onsite_name: "on-site contact",
  onsite_phone: "on-site phone",
  brief: "brief",
  amount: "agreed amount",
  consent: "consent tick",
};

export function errorSummary(errors: JobFormErrors): { count: number; fields: string } {
  // In the order the fields sit on the page.
  const keys = (Object.keys(NAMES) as (keyof JobFormErrors)[]).filter((k) => errors[k]);
  const names = [...new Set(keys.map((k) => NAMES[k]))].map((n) => `the ${n}`);
  const fields = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : (names[0] ?? "");
  return { count: keys.length, fields };
}

const read = (f: FormData) => {
  const s = (k: string) => String(f.get(k) ?? "");
  return Object.fromEntries(Object.keys(NAMES).map((k) => [k, s(k)]));
};

function errorsOf(error: z.ZodError): JobFormErrors {
  const out: JobFormErrors = {};
  for (const issue of error.issues) out[issue.path[0] as keyof JobFormErrors] ??= issue.message;
  return out;
}

function jobBody(v: z.output<typeof editSchema>) {
  return {
    city: v.city,
    area: v.area || null,
    address: v.address,
    maps_url: v.maps_url || null,
    starts_at: istInstant(v.date, v.start),
    duration_minutes: minutes(v.end) - minutes(v.start),
    onsite_contact_name: v.onsite_name || null,
    onsite_contact_phone: v.onsite_phone || null,
    brief: v.brief,
    consent: true,
  };
}

/** A new job as the API takes it. It is saved as a draft: the advance and confirming happen on the job. */
export function parseNewJob(f: FormData) {
  const parsed = createSchema.safeParse(read(f));
  if (!parsed.success) return { errors: errorsOf(parsed.error) };
  const v = parsed.data;
  return {
    body: {
      client: { name: v.client, phone: v.phone, whatsapp: v.whatsapp, city: v.city },
      job: jobBody(v),
      agreed_amount: v.amount,
    },
  };
}

export function parseJobEdit(f: FormData) {
  const parsed = editSchema.safeParse(read(f));
  if (!parsed.success) return { errors: errorsOf(parsed.error) };
  return { job: jobBody(parsed.data), amount: parsed.data.amount };
}
