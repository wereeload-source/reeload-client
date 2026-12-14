"use client";
import { SessionGate, useMe } from "@/components/auth/session-gate";
import { useJobCounts } from "@/hooks/jobs/counts/use-job-counts";
import { canOpen, groupedMenuFor, menuFor, type NavGroup } from "@/lib/nav";
import { ROLE_LABEL } from "@/lib/types";
import { AppShell } from "./app-shell";

function Frame({ children }: { children: React.ReactNode }) {
  const me = useMe();
  const counts = useJobCounts(canOpen(me.role, "jobs")).data;
  if (me.role === "reelmaker") return null; // the gate has already sent them to /m
  // An admin has every section; everyone else gets one short list under their role's name.
  const groups: NavGroup[] = me.role === "admin" ? groupedMenuFor(me.role) : [{ label: ROLE_LABEL[me.role], items: menuFor(me.role) }];
  return (
    <AppShell
      me={{ full_name: me.full_name, email: me.email, role: me.role }}
      groups={groups}
      search={canOpen(me.role, "jobs")}
      badges={
        me.role === "sales"
          ? { jobs: counts?.all, contacts: counts?.calls_today }
          : { assign: counts?.unassigned, review: counts?.ready_for_review }
      }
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
