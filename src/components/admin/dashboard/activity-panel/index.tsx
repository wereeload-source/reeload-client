"use client";
import { Loaded } from "@/components/shared/loaded";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { SalesCountsTable } from "@/components/shared/sales-counts-table";
import { colSize, Empty, Panel } from "@/components/ui";
import { useDashboardSummary } from "@/hooks/admin/dashboard/use-dashboard-summary";
import { useContacts } from "@/hooks/sales/contacts/use-contacts";
import { istDate, time } from "@/lib/format";

/** Today's calls per salesperson and the latest audit entries. */
export function ActivityPanel() {
  const contacts = useContacts({ date: istDate() });
  const summary = useDashboardSummary();
  return (
    <Panel title="Sales contacts today" className={colSize("third")}>
      <Loaded query={contacts} skeleton={<PanelSkeleton height="h-24" />}>
        {({ counts }) => <SalesCountsTable label="Sales contacts today" counts={counts} compact />}
      </Loaded>
      <h3 className="m-0 mt-2 font-sans text-[13px] font-semibold tracking-normal text-mute">Latest audit entries</h3>
      <Loaded query={summary} skeleton={<PanelSkeleton height="h-24" />}>
        {({ recent_activity }) =>
          recent_activity.length ? (
            recent_activity.slice(0, 5).map((e) => (
              <div key={e.id} className="flex gap-2.5 text-xs">
                <span className="font-mono whitespace-nowrap text-mute">{time(e.at)}</span>
                <span>
                  {e.actor_name ?? "System"}: {e.action.replace(/_/g, " ")} {e.entity.replace(/_/g, " ")}
                </span>
              </div>
            ))
          ) : (
            <Empty>No activity yet.</Empty>
          )
        }
      </Loaded>
    </Panel>
  );
}
