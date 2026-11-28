"use client";
import { useMe } from "@/components/auth/session-gate";
import { PageBar } from "@/components/shared/page-bar";
import { AccountDetails } from "./details";

export function AccountScreen() {
  const me = useMe();
  return (
    <>
      <PageBar title="My account" />
      <AccountDetails me={me} />
    </>
  );
}
