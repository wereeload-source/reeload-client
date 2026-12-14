"use client";
import { useState } from "react";
import { ChoiceInput, TextInput } from "@/components/shared/fields";
import { FormDialog, InvalidFields } from "@/components/shared/form-dialog";
import { Details } from "@/components/ui";
import { useDecideExtraTime } from "@/hooks/ops/review/use-decide-extra-time";
import { inr } from "@/lib/format";
import { chargeSchema } from "@/lib/validations/jobs";

/** Charge the client for extra time (creates a price change Admin approves) or let it go. */
export function ExtraTimeDialog({
  extraId,
  description,
  details,
  balance,
  size = "md",
}: {
  extraId: string;
  description: string;
  details: { label: string; value: React.ReactNode }[];
  /** What the client owes now, when the person may see it. */
  balance?: number;
  size?: "sm" | "md";
}) {
  const decide = useDecideExtraTime();
  const [choice, setChoice] = useState("none");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string>();
  const extra = Number(amount.replace(/[,₹\s]/g, "")) || 0;

  return (
    <FormDialog
      trigger="Decide"
      size={size}
      title="Extra time · decide on charge"
      description={description}
      submitLabel="Submit decision"
      success="Decision saved"
      width="sm:max-w-[520px]"
      onOpen={() => {
        setChoice("none");
        setAmount("");
        setError(undefined);
      }}
      onSubmit={async () => {
        if (choice === "none") return decide.mutateAsync({ extraId, decision: { charge: false } });
        const parsed = chargeSchema.safeParse({ amount });
        if (!parsed.success) {
          setError(parsed.error.issues[0].message);
          throw new InvalidFields();
        }
        return decide.mutateAsync({ extraId, decision: { charge: true, amount: parsed.data.amount } });
      }}
    >
      <div className="rounded-lg bg-sub p-3.5">
        <Details items={details} />
      </div>
      <ChoiceInput
        name="choice"
        label="Do you want to charge the client for this extra time?"
        variant="cards"
        value={choice}
        onChange={setChoice}
        options={[
          {
            id: "none",
            label: "Don't charge",
            description: `The extra time is recorded for hours only.${balance === undefined ? "" : ` The balance stays ${inr(balance)}.`}`,
          },
          { id: "charge", label: "Charge extra", description: "Becomes a price change and goes to Admin for approval." },
        ]}
      />
      {choice === "charge" && (
        <TextInput
          name="amount"
          label="Extra amount"
          prefix="₹"
          inputMode="numeric"
          isRequired
          value={amount}
          onChange={setAmount}
          error={error}
          description={balance !== undefined && extra > 0 ? `New balance after approval: ${inr(balance + extra)}` : undefined}
        />
      )}
    </FormDialog>
  );
}
