"use client";
import { KeyRound, UserCheck, UserX } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { TextInput } from "@/components/shared/fields";
import { FormDialog } from "@/components/shared/form-dialog";
import { useResetUserPassword } from "@/hooks/admin/users/use-reset-user-password";
import { useSetUserActive } from "@/hooks/admin/users/use-set-user-active";
import { issueMessage } from "@/lib/validations";
import { newPasswordSchema } from "@/lib/validations/users";

export function ToggleUser({ id, name, active }: { id: string; name: string; active: boolean }) {
  const setActive = useSetUserActive();
  return (
    <ActionButton
      icon={active ? UserX : UserCheck}
      variant={active ? "danger-soft" : "secondary"}
      confirm={active ? `Disable ${name}? They are signed out at once and cannot sign in until enabled again.` : undefined}
      success={active ? `${name} disabled` : `${name} enabled`}
      run={() => setActive.mutateAsync({ userId: id, active: !active })}
    >
      {active ? "Disable" : "Enable"}
    </ActionButton>
  );
}

export function ResetPassword({ id, name }: { id: string; name: string }) {
  const reset = useResetUserPassword();
  return (
    <FormDialog
      trigger="Reset password"
      icon={KeyRound}
      variant="ghost"
      size="sm"
      title={`Reset ${name}'s password`}
      description="They are signed out on every device, and must choose their own password at the next sign-in."
      submitLabel="Set password"
      success="Password changed"
      onSubmit={(form) => {
        const parsed = newPasswordSchema.safeParse({ password: form.get("password") });
        if (!parsed.success) throw new Error(issueMessage(parsed.error));
        return reset.mutateAsync({ userId: id, password: parsed.data.password });
      }}
    >
      <TextInput
        name="password"
        label="New temporary password"
        isRequired
        minLength={8}
        autoComplete="new-password"
        description="At least 8 characters."
      />
    </FormDialog>
  );
}
