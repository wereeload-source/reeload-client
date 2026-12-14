"use client";
import { CalendarClock } from "lucide-react";
import { useState } from "react";
import { CheckInput, TextAreaInput, TextInput } from "@/components/shared/fields";
import { FormDialog, InvalidFields } from "@/components/shared/form-dialog";
import { Callout, Details } from "@/components/ui";
import { useRescheduleJob } from "@/hooks/jobs/detail/use-reschedule-job";
import { fullDate, istInstant, timeRange } from "@/lib/format";
import { type Job, liveAssignment } from "@/lib/types";
import { fieldErrors } from "@/lib/validations";
import { rescheduleSchema } from "@/lib/validations/jobs";

export function Reschedule({ job }: { job: Job }) {
  const reschedule = useRescheduleJob();
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <FormDialog
      trigger="Reschedule"
      icon={CalendarClock}
      variant="outline"
      title="Reschedule job"
      description={`${job.code} · ${job.client_name}`}
      submitLabel="Reschedule job"
      success="Shoot moved"
      width="sm:max-w-[500px]"
      onOpen={() => setErrors({})}
      onSubmit={async (f) => {
        const parsed = rescheduleSchema.safeParse(Object.fromEntries(f));
        if (!parsed.success) {
          setErrors(fieldErrors(parsed.error));
          throw new InvalidFields();
        }
        setErrors({});
        const v = parsed.data;
        const startsAt = istInstant(v.date, v.start) ?? "";
        const minutes = (Date.parse(istInstant(v.date, v.end) ?? "") - Date.parse(startsAt)) / 60_000;
        return reschedule.mutateAsync({ jobId: job.id, input: { starts_at: startsAt, duration_minutes: minutes, reason: v.reason } });
      }}
    >
      <div className="rounded-lg bg-sub p-3.5">
        <Details
          items={[
            {
              label: "Current slot",
              value: job.starts_at ? `${fullDate(job.starts_at)} · ${timeRange(job.starts_at, job.duration_minutes)}` : "Not set",
            },
            { label: "Reelmaker", value: liveAssignment(job)?.full_name ?? "Not assigned yet" },
          ]}
        />
      </div>
      <TextInput name="date" label="New shoot date" type="date" isRequired error={errors.date} />
      <div className="grid grid-cols-2 gap-3">
        <TextInput name="start" label="Start time" type="time" isRequired error={errors.start} />
        <TextInput name="end" label="End time" type="time" isRequired error={errors.end} />
      </div>
      <TextAreaInput name="reason" label="Reason" isRequired rows={3} maxLength={300} error={errors.reason} />
      <Callout>
        The old slot is released and the new one is blocked. If the reelmaker is not free then, the shoot goes back to Operations.
      </Callout>
      <CheckInput name="informed" label="I will inform the client by phone" defaultSelected />
    </FormDialog>
  );
}
