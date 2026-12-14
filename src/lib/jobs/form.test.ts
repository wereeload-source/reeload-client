import { errorSummary, parseJobEdit, parseNewJob } from "./form";

const form = (fields: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
};

const complete = {
  client: " Café Bloom ",
  phone: "+91 98663 21457",
  whatsapp: "9866321457",
  city: "Hyderabad",
  date: "2026-12-17",
  start: "09:00",
  end: "11:30",
  address: "Road No. 36, Jubilee Hills",
  maps_url: "maps.app.goo.gl/c4fEbL0om",
  brief: "Two reels",
  amount: "18,000",
  consent: "on",
};

describe("job form", () => {
  it("builds a draft with the IST start, the minutes and a full link", () => {
    const { body } = parseNewJob(form(complete));
    expect(body?.client).toEqual({ name: "Café Bloom", phone: "9866321457", whatsapp: "9866321457", city: "Hyderabad" });
    expect(body?.job.starts_at).toBe("2026-12-17T09:00:00+05:30");
    expect(body?.job.duration_minutes).toBe(150);
    expect(body?.job.maps_url).toBe("https://maps.app.goo.gl/c4fEbL0om");
    expect(body?.job.onsite_contact_phone).toBeNull();
    expect(body?.agreed_amount).toBe(18000);
  });

  it("names every field to fix", () => {
    const { errors } = parseNewJob(form({ ...complete, phone: "98663 2145", end: "08:30", consent: "" }));
    expect(errors).toEqual({
      phone: "Enter a 10-digit mobile number",
      end: "End time must be after the start time",
      consent: "Consent is required to create a job.",
    });
    expect(errorSummary(errors ?? {})).toEqual({ count: 3, fields: "the phone number, the time window and the consent tick" });
  });

  it("does not ask for the client again when editing", () => {
    const { job, amount } = parseJobEdit(form({ ...complete, client: "", phone: "", whatsapp: "" }));
    expect(job?.duration_minutes).toBe(150);
    expect(amount).toBe(18000);
  });
});
