"use client";
import { AccountDetails } from "@/components/auth/account/details";
import { useMe } from "@/components/auth/session-gate";
import { MHeader, MMain } from "@/components/reelmaker/header";

export function ReelmakerAccountScreen() {
  const me = useMe();
  return (
    <>
      <MHeader title="My account" subtitle={me.full_name} back="/m" />
      <MMain>
        <AccountDetails me={me} />
      </MMain>
    </>
  );
}
