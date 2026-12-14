"use client";
import { IndianRupee } from "lucide-react";
import { useState } from "react";
import { TextAreaInput, TextInput } from "@/components/shared/fields";
import { FormDialog, InvalidFields } from "@/components/shared/form-dialog";
import { Callout, Details } from "@/components/ui";
import { useRequestPriceChange } from "@/hooks/jobs/detail/use-request-price-change";
import { inr } from "@/lib/format";
import type { Job } from "@/lib/types";
import { fieldErrors } from "@/lib/validations";
import { priceChangeSchema } from "@/lib/validations/jobs";

/** Any change to a confirmed price goes to Admin. `current` is the agreed amount plus approved changes. */
export function RequestPriceChange({
  job,
  current,
  received,
  isDisabled,
}: {
  job: Job;
  current: number;
  received: number;
  isDisabled?: boolean;
}) {
  const request = useRequestPriceChange();
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const next = Number(amount.replace(/[,₹\s]/g, ""));
  const delta = amount && Number.isFinite(next) ? next - current : null;

  return (
    <FormDialog
      trigger="Request price change"
      icon={IndianRupee}
      variant="outline"
      isDisabled={isDisabled}
      title="Request price change"
      description={`${job.code} · ${job.client_name} · confirmed jobs need Admin approval for any price change.`}
      submitLabel="Send for approval"
      success="Sent to Admin for approval"
      width="sm:max-w-[500px]"
      onOpen={() => {
        setAmount("");
        setErrors({});
      }}
      onSubmit={async (f) => {
        const parsed = priceChangeSchema(current).safeParse(Object.fromEntries(f));
        if (!parsed.success) {
          setErrors(fieldErrors(parsed.error));
          throw new InvalidFields();
        }
        setErrors({});
        return request.mutateAsync({ jobId: job.id, input: parsed.data });
      }}
    >
      <div className="rounded-lg bg-sub p-3.5">
        <Details
          items={[
            { label: "Current agreed", value: <span className="font-mono">{inr(current)}</span> },
            { label: "Received so far", value: <span className="font-mono text-ok">{inr(received)}</span> },
          ]}
        />
      </div>
      <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <TextInput
          name="amount"
          label="New agreed amount"
          prefix="₹"
          inputMode="numeric"
          isRequired
          value={amount}
          onChange={setAmount}
          error={errors.amount}
        />
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">Difference</span>
          <span className="rounded-md bg-warns px-3 py-2 font-mono text-sm text-warnt">
            {delta === null ? "—" : `${delta < 0 ? "−" : "+"} ${inr(Math.abs(delta))}`}
          </span>
        </div>
      </div>
      <TextAreaInput name="reason" label="Reason" isRequired rows={3} maxLength={300} error={errors.reason} />
      <Callout tone="warn">
        Admin approves or rejects this change. The balance only updates after approval. The request is logged in the audit trail.
      </Callout>
    </FormDialog>
  );
}
