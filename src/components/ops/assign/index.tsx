"use client";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { Columns } from "@/components/ui";
import { useAssignQueue } from "@/hooks/ops/assign/use-assign-queue";
import { useLeave } from "@/hooks/ops/assign/use-leave";
import { useReelmakers } from "@/hooks/ops/assign/use-reelmakers";
import { AwaitingReplyPanel } from "./awaiting-reply-panel";
import { AssignBoard } from "./board";
import { AddLeave } from "./leave";
import { LeavePanel } from "./leave-panel";

/** Operations: unassigned jobs, who has not replied yet, and who is on leave. */
export function AssignScreen() {
  const queue = useAssignQueue();
  const reelmakers = useReelmakers();
  const leave = useLeave();
  return (
    <>
      <PageBar title="Unassigned jobs" note="Prices are hidden for Operations. Overlapping bookings are refused by the system.">
        {reelmakers.data && <AddLeave reelmakers={reelmakers.data} />}
      </PageBar>
      <Loaded query={queue}>
        {({ unassigned, awaiting_reply }) => (
          <>
            <AssignBoard jobs={unassigned} />
            <Columns>
              <AwaitingReplyPanel rows={awaiting_reply} />
              <Loaded query={leave} skeleton={<PanelSkeleton />}>
                {(rows) => <LeavePanel leave={rows} reelmakers={reelmakers.data ?? []} />}
              </Loaded>
            </Columns>
          </>
        )}
      </Loaded>
    </>
  );
}
