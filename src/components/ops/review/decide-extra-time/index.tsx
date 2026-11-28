"use client";
import { BadgeIndianRupee, Ban } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { TextInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { useDecideExtraTime } from "@/hooks/ops/review/use-decide-extra-time";
import { issueMessage } from "@/lib/validations";
import { chargeSchema } from "@/lib/validations/jobs";

/** Charge the client for extra time (creates a price change Admin approves) or let it go. */
export function DecideExtraTime({ id }: { id: string }) {
  const decide = useDecideExtraTime();
  return (
    <div className="flex justify-end gap-1.5">
      <ActionButton icon={Ban} run={() => decide.mutateAsync({ extraId: id, decision: { charge: false } })} success="Not charged">
        No charge
      </ActionButton>
      <FormDialog
        trigger="Charge"
        icon={BadgeIndianRupee}
        size="sm"
        title="Charge for extra time"
        success="Price change created"
        description="Creates a price change that Admin must approve."
        onSubmit={(f) => {
          const parsed = chargeSchema.safeParse({ amount: f.get("amount") });
          if (!parsed.success) throw new Error(issueMessage(parsed.error));
          return decide.mutateAsync({ extraId: id, decision: { charge: true, amount: parsed.data.amount } });
        }}
      >
        <TextInput name="amount" label="Extra amount (₹)" inputMode="numeric" isRequired />
      </FormDialog>
    </div>
  );
}
