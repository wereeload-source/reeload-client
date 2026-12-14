"use client";
import { Alert, Button, Form } from "@heroui/react";
import { useState } from "react";
import { TextInput } from "@/components/shared/fields";
import { useChangePassword } from "@/hooks/auth/account/use-change-password";
import { formatErrorMessage } from "@/lib/errors";
import { changePasswordSchema } from "@/lib/validations/auth";

/** Current and new password. The API signs the person out everywhere once it is changed. */
export function ChangePasswordForm({ onDone, label = "Change password" }: { onDone: () => void; label?: string }) {
  const [error, setError] = useState<string | null>(null);
  const change = useChangePassword();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = changePasswordSchema.safeParse({ current: f.get("current"), next: f.get("next"), again: f.get("again") });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Check the form and try again.");
    setError(null);
    change.mutate(
      { current_password: parsed.data.current, new_password: parsed.data.next },
      { onSuccess: onDone, onError: (err) => setError(formatErrorMessage(err)) },
    );
  }

  return (
    <Form onSubmit={submit} className="flex flex-col gap-3.5">
      <TextInput name="current" label="Current password" type="password" autoComplete="current-password" isRequired />
      <TextInput
        name="next"
        label="New password"
        type="password"
        autoComplete="new-password"
        isRequired
        minLength={8}
        description="At least 8 characters."
      />
      <TextInput name="again" label="New password again" type="password" autoComplete="new-password" isRequired minLength={8} />
      {error && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{error}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}
      <Button type="submit" isPending={change.isPending} className="self-start">
        {label}
      </Button>
    </Form>
  );
}
