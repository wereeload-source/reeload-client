"use client";
import { PhoneCall } from "lucide-react";
import { SelectInput, TextInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { useLogContact } from "@/hooks/sales/contacts/use-log-contact";
import { type ContactOutcome, OUTCOME_LABEL } from "@/lib/types";
import { issueMessage } from "@/lib/validations";
import { logCallSchema } from "@/lib/validations/sales";

const OUTCOMES = (Object.keys(OUTCOME_LABEL) as ContactOutcome[]).map((o) => ({ id: o, label: OUTCOME_LABEL[o] }));

export function LogCall() {
  const log = useLogContact();
  return (
    <FormDialog
      trigger="Log call"
      icon={PhoneCall}
      title="Log a call"
      success="Call logged"
      onSubmit={(f) => {
        const parsed = logCallSchema.safeParse(Object.fromEntries(f));
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        const { name, phone, outcome, note } = parsed.data;
        return log.mutateAsync({ client_name: name, phone: phone || null, outcome, note: note || null });
      }}
    >
      <TextInput name="name" label="Client" isRequired maxLength={120} />
      <TextInput name="phone" label="Phone" type="tel" inputMode="tel" maxLength={24} />
      <SelectInput name="outcome" label="Outcome" options={OUTCOMES} defaultValue="spoken" isRequired />
      <TextInput name="note" label="Note" maxLength={500} />
    </FormDialog>
  );
}
