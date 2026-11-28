"use client";
import { Alert, Button, Card, Form } from "@heroui/react";
import { LogIn } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Brand } from "@/components/shared/brand";
import { TextInput } from "@/components/shared/fields";
import { useLogin } from "@/hooks/auth/session/use-login";
import { formatErrorMessage } from "@/lib/errors";
import { safeNext } from "@/lib/links";
import { homeFor } from "@/lib/nav";
import { loginSchema, loginTypeOf } from "@/lib/validations/auth";

function LoginCard() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const login = useLogin();
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = loginSchema.safeParse({ identifier: form.get("identifier"), password: form.get("password") });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Check the form and try again.");
    setError(null);
    login.mutate(
      { loginType: loginTypeOf(parsed.data.identifier), identifier: parsed.data.identifier, password: parsed.data.password },
      {
        onSuccess: ({ user }) => router.replace(next === "/" ? homeFor(user.role) : next),
        onError: (e) => setError(formatErrorMessage(e)),
      },
    );
  }

  return (
    <Card className="w-full max-w-sm gap-5 p-7">
      <Brand small onLight />
      <div>
        <h1 className="m-0 text-2xl font-bold tracking-tight">Sign in</h1>
        <p className="m-0 mt-1 text-[13px] text-mute">Office console and reelmaker app.</p>
      </div>
      <Form onSubmit={submit} className="grid gap-3">
        <TextInput name="identifier" label="Email or phone" autoComplete="username" isRequired />
        <TextInput name="password" label="Password" type="password" autoComplete="current-password" isRequired />
        {error && (
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Description>{error}</Alert.Description>
            </Alert.Content>
          </Alert>
        )}
        <Button type="submit" size="lg" fullWidth isPending={login.isPending}>
          <LogIn aria-hidden className="size-4" />
          {login.isPending ? "Signing in…" : "Sign in"}
        </Button>
      </Form>
    </Card>
  );
}

/** The sign-in page. The address's ?next= says where to go afterwards (only paths on this site are followed). */
export function LoginScreen() {
  return (
    <main className="grid min-h-dvh place-items-center bg-bg p-4">
      <Suspense>
        <LoginCard />
      </Suspense>
    </main>
  );
}
