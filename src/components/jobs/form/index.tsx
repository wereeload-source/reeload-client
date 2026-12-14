"use client";
import { Alert, Button, Form } from "@heroui/react";
import { Save } from "lucide-react";
import { useState } from "react";
import { CheckInput, SelectInput, TextAreaInput, TextInput } from "@/components/shared/fields";
import { LinkButton } from "@/components/shared/link-button";
import { Callout } from "@/components/ui";
import { errorSummary, type JobFormErrors } from "@/lib/jobs/form";
import { CITIES } from "@/lib/sales/cities";
import { ClientFields } from "./client-fields";
import { Section } from "./section";
import { JobSummary } from "./summary";
import type { JobValues, SetValues } from "./values";

/**
 * The job's details, shared by Create job and Edit job. `onSave` returns the fields that are wrong, or
 * nothing when it saved. A refused save keeps everything that was typed.
 */
export function JobForm({
  initial,
  editing,
  consented = false,
  pending,
  failed,
  cancelHref,
  onSave,
}: {
  initial: JobValues;
  /** The draft being edited: its code, and its client, who cannot be swapped. */
  editing?: { code: string; client: string };
  consented?: boolean;
  pending: boolean;
  failed: string | null;
  cancelHref: string;
  onSave: (form: FormData) => JobFormErrors | undefined;
}) {
  const [values, setValues] = useState(initial);
  const [consent, setConsent] = useState(consented);
  const [errors, setErrors] = useState<JobFormErrors>({});
  const set: SetValues = (patch) => setValues((v) => ({ ...v, ...patch }));
  const { count, fields } = errorSummary(errors);
  const cities = CITIES.some((c) => c.id === values.city) ? CITIES : [{ id: values.city, label: values.city }, ...CITIES];
  const text = (name: keyof JobValues) => ({
    name,
    value: values[name],
    onChange: (v: string) => set({ [name]: v }),
    error: errors[name],
  });
  const ready = !!(values.client && values.phone && values.date && values.start && values.end && values.address && values.amount);

  return (
    <Form
      className="flex flex-col gap-4"
      validationBehavior="aria"
      onSubmit={(e) => {
        e.preventDefault();
        setErrors(onSave(new FormData(e.currentTarget)) ?? {});
      }}
    >
      {count > 0 && (
        <Callout tone="bad">
          <strong className="block">
            Fix {count} {count === 1 ? "field" : "fields"} to save this job
          </strong>
          Check {fields}.
        </Callout>
      )}
      {failed && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{failed}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-4">
          <Section
            step={1}
            title="Client"
            hint={editing ? "The client of a saved job stays the same." : "Repeat clients are matched by phone number."}
          >
            {editing ? (
              <p className="m-0 text-sm font-medium">{editing.client}</p>
            ) : (
              <ClientFields values={values} set={set} errors={errors} />
            )}
          </Section>
          <Section step={2} title="Shoot details" hint="Operations blocks this time window on the reelmaker's calendar.">
            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
              <SelectInput
                name="city"
                label="City"
                options={cities}
                isRequired
                value={values.city}
                onChange={(city) => set({ city })}
                error={errors.city}
              />
              <TextInput label="Shoot date" type="date" isRequired {...text("date")} />
              <TextInput label="Start time" type="time" isRequired {...text("start")} />
              <TextInput label="End time" type="time" isRequired {...text("end")} />
            </div>
            <TextAreaInput label="Address" rows={3} maxLength={300} isRequired {...text("address")} />
            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
              <TextInput label="Area" maxLength={80} placeholder="Jubilee Hills" {...text("area")} />
              <TextInput label="Google Maps link" maxLength={500} placeholder="maps.app.goo.gl/…" {...text("maps_url")} />
              <TextInput label="On-site contact name" maxLength={120} {...text("onsite_name")} />
              <TextInput label="On-site contact phone" prefix="+91" type="tel" inputMode="tel" maxLength={20} {...text("onsite_phone")} />
            </div>
          </Section>
          <Section step={3} title="What to shoot" hint="The reelmaker reads this brief before the shoot.">
            <TextAreaInput label="Brief" rows={3} maxLength={2000} isRequired {...text("brief")} />
          </Section>
          <Section step={4} title="Price" hint="Visible to Sales, Accounts and Admin only.">
            <TextInput
              label="Agreed amount"
              prefix="₹"
              inputMode="numeric"
              inputClassName="font-mono"
              isRequired
              description="Typed by hand. Any change after confirmation needs admin approval."
              {...text("amount")}
            />
          </Section>
          <Section step={5} title="Consent" hint="Asked at booking.">
            <CheckInput
              name="consent"
              label="Client consents to footage and location being recorded"
              description="Recorded at booking. Required by the shoot policy."
              isSelected={consent}
              onChange={setConsent}
              error={errors.consent}
            />
          </Section>
          <div className="flex justify-end gap-2">
            <LinkButton href={cancelHref} variant="outline">
              Cancel
            </LinkButton>
            <Button type="submit" isPending={pending}>
              <Save aria-hidden className="size-4" />
              {editing ? "Save changes" : "Save as draft"}
            </Button>
          </div>
        </div>
        <aside aria-label="Summary" className="sticky top-4 flex min-w-[260px] flex-[1_1_280px] flex-col sm:max-w-[320px]">
          <JobSummary values={editing ? { ...values, client: editing.client } : values} code={editing?.code} ready={ready} />
        </aside>
      </div>
    </Form>
  );
}
