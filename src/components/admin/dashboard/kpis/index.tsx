"use client";
import { Skeleton } from "@heroui/react";
import { Loaded } from "@/components/shared/loaded";
import { Kpi, Kpis } from "@/components/ui";
import { useDashboardSummary } from "@/hooks/admin/dashboard/use-dashboard-summary";
import { useTodaysJobs } from "@/hooks/admin/dashboard/use-todays-jobs";
import { inr } from "@/lib/format";
import { shootCounts } from "@/lib/jobs/shoots";

const placeholder = (
  <Kpis>
    {[0, 1, 2, 3].map((i) => (
      <Skeleton key={i} className="h-[112px] rounded-[14px]" />
    ))}
  </Kpis>
);

export function DashboardKpis() {
  const summary = useDashboardSummary();
  const todays = useTodaysJobs();
  return (
    <Loaded query={summary} skeleton={placeholder}>
      {(s) => {
        const { accepted, awaiting } = shootCounts(todays.data ?? []);
        const { unassigned } = s.needs_attention;
        return (
          <Kpis>
            <Kpi label="Today's shoots" value={s.today.shoots} note={`${accepted} accepted · ${awaiting} awaiting`} />
            <Kpi
              label="Unassigned jobs"
              value={unassigned.total}
              tone={unassigned.flagged ? "bad" : "neutral"}
              note={`${unassigned.flagged} inside 48 hours`}
            />
            <Kpi label="Collected this month" value={inr(s.money.received_this_month)} tone="ok" note="Advances and balances" />
            <Kpi label="Outstanding" value={inr(s.money.outstanding)} tone="warn" note={`Across ${s.money.jobs_owing} open jobs`} />
          </Kpis>
        );
      }}
    </Loaded>
  );
}
