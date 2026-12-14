"use client";
import { CircleCheck, Lock } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { Panel } from "@/components/ui";
import { useConfirmJob } from "@/hooks/jobs/detail/use-confirm-job";
import { stamp } from "@/lib/format";
import type { Job } from "@/lib/types";

/** Confirming locks the price and hands the job to Operations. It needs an advance. */
export function ConfirmCard({ job, advanced }: { job: Job; advanced: boolean }) {
  const confirm = useConfirmJob();
  const draft = job.status === "draft" || job.status === "lead";
  if (job.status === "cancelled") return null;

  return (
    <Panel title="Confirm job" icon={Lock}>
      {draft ? (
        <>
          <ActionButton
            icon={CircleCheck}
            variant="primary"
            size="md"
            fullWidth
            isDisabled={!advanced}
            success={`Job confirmed. ${job.code} is now in Operations' unassigned list.`}
            run={() => confirm.mutateAsync(job.id)}
          >
            Confirm job
          </ActionButton>
          {!advanced && <p className="m-0 text-[13px] text-badt">Locked until an advance is recorded.</p>}
        </>
      ) : (
        <>
          <p className="m-0 flex items-center gap-2 text-[13px] font-medium text-okt">
            <CircleCheck aria-hidden className="size-4" />
            Confirmed {job.confirmed_at ? stamp(job.confirmed_at) : ""}
          </p>
          <p className="m-0 text-[13px] text-mute">Price changes from now on need Admin approval.</p>
        </>
      )}
    </Panel>
  );
}
