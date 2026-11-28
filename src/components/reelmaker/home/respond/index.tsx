"use client";
import { ActionButton } from "@/components/shared/action-button";
import { TextAreaInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { useRespondToShoot } from "@/hooks/reelmaker/home/use-respond-to-shoot";
import { useDropOut } from "@/hooks/reelmaker/shoot/use-drop-out";
import { issueMessage } from "@/lib/validations";
import { reasonSchema } from "@/lib/validations/reelmaker";

/** Accept (accent) and Decline (outline, asks why), as on the reelmaker mockup. */
export function Respond({ jobId }: { jobId: string }) {
  const respond = useRespondToShoot();
  return (
    <div className="flex gap-2.5">
      <div className="flex-1">
        <ActionButton
          variant="primary"
          size="lg"
          fullWidth
          success="Accepted. It's in your calendar."
          run={() => respond.mutateAsync({ jobId, input: { accept: true } })}
        >
          Accept
        </ActionButton>
      </div>
      <div className="flex-1">
        <FormDialog
          trigger="Decline"
          variant="outline"
          size="lg"
          fullWidth
          title="Decline this shoot"
          description="Operations has been told and will reassign this shoot."
          submitLabel="Decline"
          success="Declined"
          onSubmit={(f) => {
            const parsed = reasonSchema.safeParse({ reason: f.get("reason") });
            if (!parsed.success) throw new Error(issueMessage(parsed.error));
            return respond.mutateAsync({ jobId, input: { accept: false, reason: parsed.data.reason } });
          }}
        >
          <TextAreaInput name="reason" label="Why can't you do it?" isRequired maxLength={300} />
        </FormDialog>
      </div>
    </div>
  );
}

export function DropOut({ jobId }: { jobId: string }) {
  const dropOut = useDropOut();
  return (
    <FormDialog
      trigger="I can't do this shoot"
      variant="ghost"
      size="sm"
      title="Give back this shoot"
      description="Operations and Admin are told straight away."
      submitLabel="Give it back"
      success="Shoot given back"
      onSubmit={(f) => {
        const parsed = reasonSchema.safeParse({ reason: f.get("reason") });
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return dropOut.mutateAsync({ jobId, reason: parsed.data.reason });
      }}
    >
      <TextAreaInput name="reason" label="Reason" isRequired maxLength={300} />
    </FormDialog>
  );
}
