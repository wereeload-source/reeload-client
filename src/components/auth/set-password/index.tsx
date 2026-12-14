"use client";
import { Button, Card } from "@heroui/react";
import { useState } from "react";
import { ChangePasswordForm } from "@/components/auth/change-password-form";
import { Brand } from "@/components/shared/brand";
import { useSignOut } from "@/hooks/auth/session/use-sign-out";

/** Shown instead of the app while the person still has a password somebody else chose. */
export function SetPassword({ name }: { name: string }) {
  const [done, setDone] = useState(false);
  const signOut = useSignOut();

  return (
    <main className="grid min-h-dvh place-items-center bg-bg p-4">
      <Card className="w-full max-w-sm gap-5 p-7">
        <Brand small onLight />
        <div>
          <h1 className="m-0 text-2xl font-bold tracking-tight">{done ? "Password saved" : "Choose your own password"}</h1>
          <p className="m-0 mt-1 text-[13px] text-mute">
            {done
              ? "Sign in again with your new password."
              : `${name}, you are signed in with a starting password. Set your own to continue.`}
          </p>
        </div>
        {done ? (
          <Button size="lg" fullWidth onPress={() => void signOut()}>
            Sign in again
          </Button>
        ) : (
          <>
            <ChangePasswordForm label="Save password" onDone={() => setDone(true)} />
            <Button variant="ghost" size="sm" onPress={() => void signOut()}>
              Sign out
            </Button>
          </>
        )}
      </Card>
    </main>
  );
}
