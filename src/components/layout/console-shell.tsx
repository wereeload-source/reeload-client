"use client";
import { SessionGate, useMe } from "@/components/auth/session-gate";
import { canOpen, groupedMenuFor, ROLE_NOTE } from "@/lib/nav";
import { AppShell } from "./app-shell";

function Frame({ children }: { children: React.ReactNode }) {
  const me = useMe();
  if (me.role === "reelmaker") return null; // the gate has already sent them to /m
  return (
    <AppShell
      me={{ full_name: me.full_name, email: me.email, role: me.role }}
      groups={groupedMenuFor(me.role)}
      note={ROLE_NOTE[me.role]}
      search={canOpen(me.role, "jobs")}
    >
      {children}
    </AppShell>
  );
}

/** The office console: the access gate, then the sidebar frame for this person's role. */
export function ConsoleShell({ children }: { children: React.ReactNode }) {
  return (
    <SessionGate area="office">
      <Frame>{children}</Frame>
    </SessionGate>
  );
}
