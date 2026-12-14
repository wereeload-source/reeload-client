"use client";
import { Radio, RadioGroup, Spinner } from "@heroui/react";
import { useState } from "react";
import { SelectInput, TextAreaInput } from "@/components/shared/fields";
import { FormModal, InvalidFields } from "@/components/shared/form-dialog";
import { Avatar, Callout, Chip, Empty } from "@/components/ui";
import { useAssignJob } from "@/hooks/ops/assign/use-assign-job";
import { useCandidates } from "@/hooks/ops/assign/use-candidates";
import { formatErrorMessage } from "@/lib/errors";
import { duration, fullDate, timeRange } from "@/lib/format";
import { splitCandidates } from "@/lib/ops/candidates";
import type { Candidate, Job } from "@/lib/types";

export type AssignTarget = Pick<Job, "id" | "code" | "client_name" | "city" | "area" | "starts_at" | "duration_minutes" | "last_release">;

type Props = {
  job: AssignTarget;
  /** Set when the shoot already has someone: the new pick replaces them. */
  current?: { reelmaker_id: string; full_name: string };
};

const card =
  "flex w-full items-center gap-3 rounded-lg border border-line bg-paper px-3 py-2.5 text-left transition-colors data-[selected=true]:border-brand data-[selected=true]:bg-brand-tint data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus";

const WHY = ["Reelmaker dropped out", "Reelmaker on leave", "Client asked for someone else", "Change of schedule", "Other"].map(
  (label) => ({ id: label, label }),
);

const about = (c: Candidate, job: AssignTarget, replacing: boolean) =>
  [
    c.kind === "full_time" ? "Full-time" : "Freelance",
    c.base_city,
    replacing ? `free ${timeRange(job.starts_at, job.duration_minutes)}` : `${duration(c.month_minutes)} this month`,
  ].join(" · ");

function Body({
  job,
  current,
  pick,
  onPick,
  refused,
}: Props & { pick: string | null; onPick: (id: string) => void; refused: string | null }) {
  const query = useCandidates(job.id);
  const { free, note } = splitCandidates(
    (query.data ?? []).filter((c) => c.id !== current?.reelmaker_id),
    job.last_release,
  );

  return (
    <>
      {!current && (
        <div className="rounded-lg border border-line bg-sub px-3 py-2.5 text-[13px] leading-5">
          <div className="font-medium">
            <span className="font-mono">{job.code}</span> · {job.client_name}
          </div>
          <div className="text-mute">
            {fullDate(job.starts_at)} · {timeRange(job.starts_at, job.duration_minutes)} · {[job.area, job.city].filter(Boolean).join(", ")}
          </div>
        </div>
      )}
      {refused && <Callout tone="bad">{refused}</Callout>}
      {!current && <div className="text-xs font-semibold">Free for this time</div>}
      {query.isPending ? (
        <div className="grid place-items-center p-4">
          <Spinner aria-label="Loading reelmakers" />
        </div>
      ) : query.error ? (
        <Callout tone="bad">{formatErrorMessage(query.error)}</Callout>
      ) : free.length === 0 ? (
        <Empty>Nobody is free for this time. Move the shoot or add a reelmaker.</Empty>
      ) : (
        <RadioGroup aria-label="Free reelmakers" value={pick} onChange={onPick} className="max-h-60 gap-2 overflow-y-auto">
          {free.map((c) => (
            <Radio key={c.id} value={c.id} className="m-0 w-full">
              <Radio.Content className={card}>
                <Avatar name={c.full_name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{c.full_name}</span>
                  <span className="block truncate text-xs text-mute">{about(c, job, !!current)}</span>
                </span>
                <Chip tone={pick === c.id ? "brand" : "ok"} dot>
                  {pick === c.id ? "Selected" : "Free"}
                </Chip>
              </Radio.Content>
            </Radio>
          ))}
        </RadioGroup>
      )}

      {current ? (
        <>
          <SelectInput name="why" label="Reason" defaultValue={WHY[0].id} options={WHY} />
          <TextAreaInput name="note" label="Note" isRequired maxLength={260} />
          <Callout>The reason is written to the audit log. The new reelmaker must accept.</Callout>
        </>
      ) : (
        note && <Callout>{note}</Callout>
      )}
    </>
  );
}

/** Assign (or reassign) one shoot. Only reelmakers who are free for its time can be picked. */
export function AssignDialog({ job, current, open, onOpenChange }: Props & { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [pick, setPick] = useState<string | null>(null);
  const [refused, setRefused] = useState<string | null>(null);
  const assign = useAssignJob();
  const choose = (id: string) => {
    setRefused(null);
    setPick(id);
  };
  const close = (next: boolean) => {
    if (!next) {
      setPick(null);
      setRefused(null);
    }
    onOpenChange(next);
  };

  return (
    <FormModal
      open={open}
      onOpenChange={close}
      width="sm:max-w-[520px]"
      title={current ? "Reassign reelmaker" : "Assign reelmaker"}
      description={
        current
          ? `${current.full_name}’s time is released and the new reelmaker’s time is blocked.`
          : "Only reelmakers who are free for this time are listed."
      }
      submitLabel={current ? "Reassign" : "Assign and block time"}
      submitDisabled={!pick}
      success="Assigned. Their calendar is blocked and they have been asked to accept."
      onSubmit={async (form) => {
        if (!pick) throw new Error("Pick a reelmaker");
        const note = String(form.get("note") ?? "").trim();
        if (current && note.length < 3) throw new Error("Add a note saying why");
        setRefused(null);
        try {
          await assign.mutateAsync({
            jobId: job.id,
            reelmakerId: pick,
            ...(current ? { replace: true, reason: `${String(form.get("why"))}: ${note}` } : {}),
          });
        } catch (error) {
          setPick(null);
          setRefused(formatErrorMessage(error));
          throw new InvalidFields();
        }
      }}
    >
      <Body job={job} current={current} pick={pick} onPick={choose} refused={refused} />
    </FormModal>
  );
}
