"use client";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChoiceInput, SelectInput, TextAreaInput, TextInput } from "@/components/shared/fields";
import { FormDialog, InvalidFields } from "@/components/shared/form-dialog";
import { Callout } from "@/components/ui";
import { useClientLookup } from "@/hooks/sales/clients/use-client-lookup";
import { useLogContact } from "@/hooks/sales/contacts/use-log-contact";
import { newJobHref } from "@/lib/links";
import { CITIES } from "@/lib/sales/cities";
import { mobileDigits } from "@/lib/sales/phone";
import { type ContactOutcome, OUTCOME_LABEL } from "@/lib/types";
import { fieldErrors } from "@/lib/validations";
import { contactSchema } from "@/lib/validations/sales";

const OUTCOMES = (["spoken", "approved", "rejected", "follow_up"] satisfies ContactOutcome[]).map((id) => ({
  id,
  label: OUTCOME_LABEL[id],
}));

/** Logs a call. The phone number decides whether it belongs to a client already on file. */
export function AddConversation() {
  const router = useRouter();
  const log = useLogContact();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const digits = mobileDigits(phone);
  const known = useClientLookup(digits).data;

  async function save(f: FormData) {
    const parsed = contactSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      throw new InvalidFields();
    }
    setErrors({});
    const v = parsed.data;
    const saved = await log.mutateAsync({
      client_name: v.name,
      phone: v.phone,
      city: v.city || null,
      outcome: v.outcome,
      note: v.note || null,
    });
    if (f.get("intent") === "create" && saved.client_id) router.push(newJobHref(saved.client_id));
  }

  return (
    <FormDialog
      trigger="Add conversation"
      icon={Plus}
      title="Add conversation"
      description="Log every call. Approved conversations can be turned into a job."
      success="Conversation saved"
      width="sm:max-w-[520px]"
      also={{ label: "Save", intent: "save" }}
      intent="create"
      submitLabel="Save & create job"
      onOpen={() => {
        setPhone("");
        setName("");
        setErrors({});
      }}
      onSubmit={save}
    >
      <TextInput
        name="phone"
        label="Phone number"
        prefix="+91"
        type="tel"
        inputMode="tel"
        isRequired
        maxLength={20}
        value={phone}
        onChange={setPhone}
        error={errors.phone}
        description="Repeat clients are matched by phone number."
      />
      {digits.length === 10 && known !== undefined && (
        <Callout>
          {known
            ? `This number belongs to ${known.name}. The call is added to their history.`
            : name.trim()
              ? `No client with this number yet. A new client “${name.trim()}” will be created.`
              : "No client with this number yet. A new client will be created."}
        </Callout>
      )}
      <TextInput
        key={known?.id ?? "new"}
        name="name"
        label="Client / business name"
        isRequired
        maxLength={120}
        defaultValue={known?.name ?? name}
        onChange={setName}
        error={errors.name}
      />
      <SelectInput key={`city-${known?.id ?? "new"}`} name="city" label="City" options={CITIES} defaultValue={known?.city ?? "Hyderabad"} />
      <ChoiceInput name="outcome" label="Outcome" options={OUTCOMES} defaultValue="spoken" />
      <TextAreaInput name="note" label="Note" rows={3} maxLength={500} />
    </FormDialog>
  );
}
