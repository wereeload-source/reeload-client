"use client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SelectInput, TextAreaInput, TextInput } from "@/components/shared/fields";
import { FormDialog, FormModal } from "@/components/shared/form-dialog";
import { RowMenu } from "@/components/shared/row-menu";
import { Callout } from "@/components/ui";
import { useAddLeave } from "@/hooks/ops/assign/use-add-leave";
import { useRemoveLeave } from "@/hooks/ops/assign/use-remove-leave";
import { leaveWindow } from "@/lib/ops/leave";
import type { Reelmaker } from "@/lib/types";

export function AddLeave({ reelmakers, reelmakerId }: { reelmakers: Reelmaker[]; reelmakerId?: string }) {
  const add = useAddLeave();
  return (
    <FormDialog
      trigger="Add leave"
      icon={Plus}
      title="Add leave"
      description="The reelmaker will not be offered for jobs on these dates."
      submitLabel="Save leave"
      success="Leave added"
      width="sm:max-w-[520px]"
      onSubmit={(f) => {
        const v = (k: string) => String(f.get(k) ?? "");
        const window = leaveWindow(v("from"), v("to"));
        if (!window) throw new Error("Pick the first and last day");
        return add.mutateAsync({ reelmaker_id: v("reelmaker_id"), ...window, note: v("note").trim() || null });
      }}
    >
      <SelectInput
        name="reelmaker_id"
        label="Reelmaker"
        isRequired
        defaultValue={reelmakerId}
        options={reelmakers.filter((r) => r.active).map((r) => ({ id: r.id, label: r.full_name }))}
      />
      <div className="grid grid-cols-2 gap-3">
        <TextInput name="from" label="From" type="date" isRequired />
        <TextInput name="to" label="To" type="date" isRequired />
      </div>
      <TextAreaInput name="note" label="Reason" maxLength={200} />
      <Callout tone="warn">Jobs already assigned on these dates are not moved. Reassign them from the job page.</Callout>
    </FormDialog>
  );
}

/** The "…" on a leave row. */
export function LeaveMenu({ id, name }: { id: string; name: string }) {
  const remove = useRemoveLeave();
  const [asking, setAsking] = useState(false);
  return (
    <>
      <RowMenu
        label={`Actions for ${name}'s leave`}
        actions={[{ id: "remove", label: "Remove leave", danger: true, onAction: () => setAsking(true) }]}
      />
      <FormModal
        open={asking}
        onOpenChange={setAsking}
        title="Remove this leave?"
        description={`${name} can be offered jobs on these dates again.`}
        submitLabel="Remove leave"
        submitVariant="danger"
        success="Leave removed"
        onSubmit={() => remove.mutateAsync(id)}
      >
        {null}
      </FormModal>
    </>
  );
}
