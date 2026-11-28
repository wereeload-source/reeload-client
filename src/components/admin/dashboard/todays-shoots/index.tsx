"use client";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { ShootsTable } from "@/components/shared/shoots-table";
import { colSize, Panel } from "@/components/ui";
import { useTodaysJobs } from "@/hooks/admin/dashboard/use-todays-jobs";

export function TodaysShoots() {
  const todays = useTodaysJobs();
  return (
    <Panel
      title="Today's shoots"
      aside={
        <LinkButton href="/calendar" variant="ghost" size="sm">
          Open calendar
        </LinkButton>
      }
      className={colSize("main")}
    >
      <Loaded query={todays} skeleton={<PanelSkeleton />}>
        {(shoots) => <ShootsTable label="Today's shoots" jobs={shoots} empty="No shoots today." />}
      </Loaded>
    </Panel>
  );
}
