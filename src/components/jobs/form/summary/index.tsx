import { Card } from "@heroui/react";
import { Check } from "lucide-react";
import { Callout, Chip, Details } from "@/components/ui";
import { fullDate, inr, istInstant, timeRange } from "@/lib/format";
import type { JobValues } from "../values";

function NextStep({ label, done }: { label: string; done: boolean }) {
  return (
    <li className="flex items-center gap-2.5">
      <span
        aria-hidden
        className={`grid size-4 flex-none place-items-center rounded-full border ${done ? "border-ok bg-ok text-white" : "border-line2"}`}
      >
        {done && <Check className="size-3" />}
      </span>
      {label}
      {done && <span className="sr-only">(done)</span>}
    </li>
  );
}

/** What is being booked, filled in as it is typed. */
export function JobSummary({ values, code, ready }: { values: JobValues; code?: string; ready: boolean }) {
  const startsAt = istInstant(values.date, values.start);
  const minutes =
    startsAt && values.end > values.start
      ? (Date.parse(istInstant(values.date, values.end) ?? startsAt) - Date.parse(startsAt)) / 60_000
      : null;
  const amount = Number(values.amount.replace(/[,₹\s]/g, ""));
  return (
    <Card className="gap-3 p-5">
      <h2 className="m-0 text-base font-semibold">Job summary</h2>
      <div className="flex items-center gap-2 font-mono text-[13px]">
        {code ?? "New job"} <Chip dot>Draft</Chip>
      </div>
      <Details
        items={[
          { label: "Client", value: values.client },
          { label: "Shoot", value: startsAt ? `${fullDate(startsAt)} · ${timeRange(startsAt, minutes)}` : null },
          { label: "City", value: values.city },
          { label: "Agreed", value: amount > 0 ? <span className="font-mono font-medium">{inr(amount)}</span> : null },
        ]}
      />
      <div className="border-t border-line pt-3">
        <div className="text-[11px] font-semibold tracking-wide text-mute uppercase">Next steps</div>
        <ol className="m-0 mt-2 flex list-none flex-col gap-2 p-0 text-[13px]">
          <NextStep label="Fill in the job details" done={ready} />
          <NextStep label="Record an advance" done={false} />
          <NextStep label="Confirm the job" done={false} />
        </ol>
      </div>
      <Callout>A job can't be confirmed without an advance.</Callout>
    </Card>
  );
}
