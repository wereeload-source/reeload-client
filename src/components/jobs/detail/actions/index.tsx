"use client";
import { toast } from "@heroui/react";
import { Clock4, Download, Link2, Link2Off, PackageCheck, ShieldCheck, Undo2 } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { CheckInput, TextAreaInput, TextInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { useAddExtraTime } from "@/hooks/jobs/detail/use-add-extra-time";
import { useCreateShareLink } from "@/hooks/jobs/detail/use-create-share-link";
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

export function SendBack({ jobId }: { jobId: string }) {
  const sendBack = useSendBack();
  return (
    <FormDialog
      trigger="Send back"
      icon={Undo2}
      variant="outline"
      title="Send the work back"
      success="Sent back to the reelmaker"
      onSubmit={(f) => {
        const parsed = sendBackSchema.safeParse(fields(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return sendBack.mutateAsync({ jobId, note: parsed.data.note });
      }}
    >
      <TextAreaInput name="note" label="What needs fixing" isRequired maxLength={500} />
    </FormDialog>
  );
}

export function AddExtraTime({ jobId }: { jobId: string }) {
  const add = useAddExtraTime();
  return (
    <FormDialog
      trigger="Extra time"
      icon={Clock4}
      variant="outline"
      title="Add extra time"
      description="Sales decides whether the client is charged."
      success="Extra time added"
      onSubmit={(f) => {
        const parsed = extraTimeSchema.safeParse(fields(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return add.mutateAsync({ jobId, input: { minutes: parsed.data.minutes, note: parsed.data.note || null } });
      }}
    >
      <TextInput name="minutes" label="Minutes" type="number" min="1" max="1440" isRequired />
      <TextInput name="note" label="Note" maxLength={300} />
    </FormDialog>
  );
}

export function ReleaseCheckin({ jobId, waitSeconds }: { jobId: string; waitSeconds: number }) {
  const release = useReleaseCheckin();
  return (
    <FormDialog
      trigger={waitSeconds > 0 ? `Release in ${Math.ceil(waitSeconds / 60)} min` : "Release check-in"}
      icon={ShieldCheck}
      variant="outline"
      isDisabled={waitSeconds > 0}
      title="Approve check-in without the code"
      description="Only after the client could not be reached. Your name and reason are recorded."
      success="Check-in released"
      onSubmit={(f) => {
        const parsed = releaseCheckinSchema.safeParse(fields(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return release.mutateAsync({ jobId, reason: parsed.data.reason });
      }}
    >
      <TextAreaInput name="reason" label="Reason" isRequired maxLength={300} />
    </FormDialog>
  );
}

export function CreateShareLink({ jobId, allowRaw }: { jobId: string; allowRaw: boolean }) {
  const create = useCreateShareLink();
  return (
    <FormDialog
      trigger="Create download link"
      icon={Link2}
      variant="outline"
      title="Client download link"
      description="The link is shown once and copied to your clipboard. Only its hash is stored."
      submitLabel="Create link"
      onSubmit={async (f) => {
        const r = await create.mutateAsync({ jobId, includeRaw: allowRaw && f.get("include_raw") === "on" });
        await navigator.clipboard?.writeText(r.url).catch(() => undefined);
        toast.success("Link copied", { description: r.url, timeout: 20_000 });
      }}
    >
      {allowRaw ? (
        <CheckInput name="include_raw" label="Include raw files" />
      ) : (
        <p className="text-sm text-mute">Raw files are not shared (Admin setting).</p>
      )}
    </FormDialog>
  );
}

export function RevokeLink({ id }: { id: string }) {
  const revoke = useRevokeShareLink();
  return (
    <ActionButton
      icon={Link2Off}
      variant="danger-soft"
      confirm="Revoke this link? The client will no longer be able to download."
      success="Link revoked"
      run={() => revoke.mutateAsync(id)}
    >
      Revoke
    </ActionButton>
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
