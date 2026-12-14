"use client";
import { Plus, Trash2 } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { SelectInput, TextInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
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
      description="Refused if the reelmaker already has a shoot in that time."
      success="Leave added"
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
        <TextInput name="from" label="First day" type="date" isRequired />
        <TextInput name="to" label="Last day" type="date" />
      </div>
      <TextInput name="note" label="Reason" maxLength={200} />
    </FormDialog>
  );
}

export function RemoveLeave({ id }: { id: string }) {
  const remove = useRemoveLeave();
  return (
    <ActionButton icon={Trash2} variant="ghost" confirm="Remove this leave?" success="Leave removed" run={() => remove.mutateAsync(id)}>
      Remove
    </ActionButton>
  );
}
