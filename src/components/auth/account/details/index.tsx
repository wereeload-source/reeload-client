"use client";
import { Alert, Button, Card } from "@heroui/react";
import { useState } from "react";
import { ChangePasswordForm } from "@/components/auth/change-password-form";
import { useSignOut } from "@/hooks/auth/session/use-sign-out";
import { type Profile, ROLE_LABEL } from "@/lib/types";

/** The signed-in person's details and a password change (which signs them out everywhere). */
export function AccountDetails({ me }: { me: Profile }) {
  const [done, setDone] = useState(false);
  const signOut = useSignOut();

  return (
    <div className="flex flex-wrap items-start gap-5">
      <Card className="min-w-[280px] flex-[1_1_320px] gap-3 p-6">
        <h2 className="m-0 text-lg font-semibold">Your details</h2>
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-mute">Name</dt>
          <dd className="m-0 font-medium">{me.full_name}</dd>
          <dt className="text-mute">Email</dt>
          <dd className="m-0">{me.email}</dd>
          <dt className="text-mute">Phone</dt>
          <dd className="m-0 font-mono">{me.phone ?? "Not set"}</dd>
          <dt className="text-mute">Role</dt>
          <dd className="m-0">{ROLE_LABEL[me.role]}</dd>
        </dl>
        <p className="m-0 text-xs text-mute">To change your name, phone or role, ask an admin.</p>
      </Card>

      <Card className="min-w-[280px] flex-[1_1_360px] gap-4 p-6">
        <h2 className="m-0 text-lg font-semibold">Change password</h2>
        {done ? (
          <>
            <Alert status="success">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Description>
                  Password changed. You have been signed out on every device. Sign in again with the new password.
                </Alert.Description>
              </Alert.Content>
            </Alert>
            <Button className="self-start" onPress={() => void signOut()}>
              Sign in again
            </Button>
          </>
        ) : (
          <ChangePasswordForm onDone={() => setDone(true)} />
        )}
      </Card>
    </div>
  );
}
