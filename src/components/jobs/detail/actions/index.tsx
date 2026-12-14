"use client";
import { Download, PackageCheck, ShieldCheck, Undo2 } from "lucide-react";
import { useState } from "react";
import { ActionButton } from "@/components/shared/action-button";
import { SelectInput, TextAreaInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { Callout } from "@/components/ui";
import { useAddExtraTime } from "@/hooks/jobs/detail/use-add-extra-time";
import { useOpenDownload } from "@/hooks/jobs/detail/use-open-download";
import { useReleaseCheckin } from "@/hooks/jobs/detail/use-release-checkin";
import { useReleaseWork } from "@/hooks/jobs/detail/use-release-work";
import { useRevokeShareLink } from "@/hooks/jobs/detail/use-revoke-share-link";
import { useSendBack } from "@/hooks/jobs/detail/use-send-back";
import { issueMessage } from "@/lib/validations";
import { extraTimeSchema, releaseCheckinSchema, sendBackSchema } from "@/lib/validations/jobs";

const fields = (f: FormData) => Object.fromEntries(f);

export function ReleaseWork({ jobId }: { jobId: string }) {
  const release = useReleaseWork();
  return (
    <ActionButton
      icon={PackageCheck}
      variant="primary"
      size="md"
      success="Work released"
      confirm="Release this work? If nothing is owed the job becomes Paid."
      run={() => release.mutateAsync(jobId)}
    >
      Release work
    </ActionButton>
  );
}

const FIXES = [
  { id: "Edited reels", label: "Edited reels" },
  { id: "Raw files", label: "Raw files" },
  { id: "Raw and edited files", label: "Raw and edited files" },
];

export function SendBack({ jobId, reelmaker }: { jobId: string; reelmaker?: string }) {
  const sendBack = useSendBack();
  return (
    <FormDialog
      trigger="Send back"
      icon={Undo2}
      variant="outline"
      title="Send back for fixes"
      description={`${reelmaker ?? "The reelmaker"} gets an in-app notice and can upload again.`}
      submitLabel="Send back"
      submitVariant="danger"
      success="Sent back to the reelmaker"
      width="sm:max-w-[520px]"
      onSubmit={(f) => {
        const parsed = sendBackSchema.safeParse(fields(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return sendBack.mutateAsync({ jobId, note: `${String(f.get("what"))}: ${parsed.data.note}`.slice(0, 500) });
      }}
    >
      <SelectInput name="what" label="What needs fixing" defaultValue={FIXES[0].id} options={FIXES} />
      <TextAreaInput name="note" label="Note to the reelmaker" isRequired maxLength={470} />
      <Callout>The job stays open until you release it. Deletion dates do not move.</Callout>
    </FormDialog>
  );
}

const HOURS = Array.from({ length: 13 }, (_, h) => ({ id: String(h), label: String(h) }));
const MINUTES = ["00", "15", "30", "45"].map((m) => ({ id: String(Number(m)), label: m }));

export function AddExtraTime({ jobId }: { jobId: string }) {
  const add = useAddExtraTime();
  const [opened, setOpened] = useState(0);
  return (
    <FormDialog
      trigger="Add extra time"
      variant="outline"
      fullWidth
      title="Add extra time"
      description="Sales is notified and decides whether to charge."
      submitLabel="Add extra time"
      success="Extra time added"
      width="sm:max-w-[520px]"
      onOpen={() => setOpened((n) => n + 1)}
      onSubmit={(f) => {
        const parsed = extraTimeSchema.safeParse(fields(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return add.mutateAsync({ jobId, input: parsed.data });
      }}
    >
      <div key={opened} className="grid grid-cols-2 gap-3">
        <SelectInput name="hours" label="Hours" defaultValue="1" options={HOURS} />
        <SelectInput name="minutes" label="Minutes" defaultValue="0" options={MINUTES} />
      </div>
      <TextAreaInput name="note" label="Note" isRequired maxLength={300} />
      <Callout>Operations records time only. No amounts are shown or entered here.</Callout>
    </FormDialog>
  );
}

/** Operations lets a reelmaker in when the client has not read out the code after five minutes. */
export function ApproveCheckin({ jobId, name, waitSeconds }: { jobId: string; name?: string; waitSeconds: number }) {
  const release = useReleaseCheckin();
  const first = name?.split(" ")[0] ?? "The reelmaker";
  return (
    <FormDialog
      trigger={waitSeconds > 0 ? `Approve in ${Math.ceil(waitSeconds / 60)} min` : "Approve check-in"}
      icon={ShieldCheck}
      fullWidth
      isDisabled={waitSeconds > 0}
      title="Approve check-in"
      description="Use this only after speaking to the reelmaker on the phone."
      submitLabel="Approve check-in"
      success="Check-in approved"
      width="sm:max-w-[520px]"
      onSubmit={(f) => {
        const parsed = releaseCheckinSchema.safeParse(fields(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return release.mutateAsync({ jobId, reason: parsed.data.reason });
      }}
    >
      <TextAreaInput name="reason" label="Reason" isRequired maxLength={300} />
      <Callout tone="warn">
        Logged with your name and time, and visible to Admin. It cannot be edited. {first} still takes the selfie and location photo.
      </Callout>
    </FormDialog>
  );
}

/** Ends every live link for the job, so the client cannot open any of them. */
export function RevokeLinks({ ids, client, onDone }: { ids: string[]; client: string; onDone?: () => void }) {
  const revoke = useRevokeShareLink();
  return (
    <FormDialog
      trigger="Revoke link"
      variant="danger"
      fullWidth
      title="Revoke this download link?"
      description={`${client} will not be able to open it any more.`}
      submitLabel="Revoke link"
      submitVariant="danger"
      success="Link revoked"
      onSubmit={async () => {
        for (const id of ids) await revoke.mutateAsync(id);
        onDone?.();
      }}
    >
      <Callout tone="warn">This is logged. You can create a new link while the files still exist.</Callout>
    </FormDialog>
  );
}

export function DownloadFile({ id }: { id: string }) {
  const open = useOpenDownload();
  return (
    <ActionButton icon={Download} variant="ghost" run={() => open.mutateAsync(id)}>
      Download
    </ActionButton>
  );
}
