import { Clock } from "lucide-react";
import { ExtraTimeDialog } from "@/components/shared/extra-time-dialog";
import { Details } from "@/components/ui";
import { duration, stamp } from "@/lib/format";
import type { Job, JobExtraTime } from "@/lib/types";

/** Extra time Operations added that Sales has not yet decided about. */
export function ExtraTimeDecision({ job, row, balance }: { job: Job; row: JobExtraTime; balance?: number }) {
  const details = [
    { label: "Extra time", value: <span className="font-mono">+{duration(row.minutes)}</span> },
    { label: "Added by", value: `${row.added_by_name ?? "Operations"} · ${stamp(row.created_at)}` },
    { label: "Note", value: row.note },
  ];
  return (
    <section aria-label="Extra time to decide" className="flex flex-col gap-3 rounded-lg border border-warnb bg-warns p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 flex items-center gap-2 text-base font-semibold">
          <Clock aria-hidden className="size-[18px] text-warn" /> Extra time added · decision needed
        </h2>
        <ExtraTimeDialog extraId={row.id} description={`${job.code} · ${job.client_name}`} details={details} balance={balance} />
      </div>
      <Details items={details} />
      <p className="m-0 text-xs text-warnt">
        Operations can't see prices. You decide whether to charge; a charge goes to Admin for approval.
      </p>
    </section>
  );
}
