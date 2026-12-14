"use client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { ChoiceInput, TextInput } from "@/components/shared/fields";
import { FormDialog, InvalidFields } from "@/components/shared/form-dialog";
import { Callout } from "@/components/ui";
import { useRecordAdvance } from "@/hooks/jobs/detail/use-record-advance";
import { inr, istDate } from "@/lib/format";
import { type Job, METHOD_LABEL, type PaymentMethod } from "@/lib/types";
import { fieldErrors } from "@/lib/validations";
import { advanceSchema } from "@/lib/validations/jobs";

const METHODS = (["upi", "bank_transfer", "cash"] satisfies PaymentMethod[]).map((id) => ({ id, label: METHOD_LABEL[id] }));

export function RecordAdvance({ job }: { job: Job }) {
  const record = useRecordAdvance();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [method, setMethod] = useState("upi");

  return (
    <FormDialog
      trigger="Record advance"
      icon={Plus}
      variant="outline"
      fullWidth
      title="Record advance"
      description={`${job.code} · ${job.client_name}${job.agreed_amount ? ` · agreed ${inr(job.agreed_amount)}` : ""}`}
      submitLabel="Record advance"
      success="Advance recorded"
      width="sm:max-w-[500px]"
      onOpen={() => {
        setErrors({});
        setMethod("upi");
      }}
      onSubmit={async (f) => {
        const parsed = advanceSchema.safeParse(Object.fromEntries(f));
        if (!parsed.success) {
          setErrors(fieldErrors(parsed.error));
          throw new InvalidFields();
        }
        setErrors({});
        const v = parsed.data;
        return record.mutateAsync({
          jobId: job.id,
          input: { amount: v.amount, method: v.method, reference: v.reference || null, paid_on: v.paid_on },
        });
      }}
    >
      <TextInput
        name="amount"
        label="Amount"
        prefix="₹"
        inputMode="numeric"
        isRequired
        error={errors.amount}
        description="Any amount above ₹0 unlocks Confirm job."
      />
      <ChoiceInput name="method" label="Payment method" variant="segmented" options={METHODS} value={method} onChange={setMethod} />
      <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <TextInput name="reference" label="UTR / reference" isRequired={method !== "cash"} maxLength={120} error={errors.reference} />
        <TextInput name="paid_on" label="Paid on" type="date" isRequired max={istDate()} defaultValue={istDate()} error={errors.paid_on} />
      </div>
      <Callout>Recorded payments can't be edited or deleted. They are logged in the audit trail.</Callout>
    </FormDialog>
  );
}
