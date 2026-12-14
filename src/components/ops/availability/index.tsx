"use client";
import { useSearchParams } from "next/navigation";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { AddLeave, LeaveMenu } from "@/components/ops/assign/leave";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { QuickViews } from "@/components/shared/quick-views";
import { Person } from "@/components/ui";
import { useLeave } from "@/hooks/ops/assign/use-leave";
import { useReelmakers } from "@/hooks/ops/assign/use-reelmakers";
import { dateOnly } from "@/lib/format";
import { lastLeaveDay } from "@/lib/ops/leave";
import { choiceParam } from "@/lib/url-state";

const VIEWS = ["upcoming", "past"] as const;

/** Leave: booked days off, which keep a reelmaker out of assignment. */
export function AvailabilityScreen() {
  const when = choiceParam(useSearchParams().get("view"), VIEWS, "upcoming");
  const leave = useLeave({ when });
  const reelmakers = useReelmakers();
  const counts = leave.data?.counts;
  useCrumb(when === "past" ? "Past leave" : null);

  return (
    <>
      <PageBar title="Leave and availability" subtitle="Reelmakers on leave are left out of assignment">
        {reelmakers.data && <AddLeave reelmakers={reelmakers.data} />}
      </PageBar>
      <QuickViews
        label="Leave views"
        current={when}
        views={[
          { id: "upcoming", label: "Upcoming", count: counts?.upcoming },
          { id: "past", label: "Past", count: counts?.past },
        ]}
      />
      <Loaded query={leave}>
        {({ items }) => (
          <DataTable
            framed
            label="Leave"
            minWidth={720}
            isEmpty={!items.length}
            empty={when === "past" ? "No past leave." : "No leave booked."}
            columns={[
              { label: "Reelmaker" },
              { label: "From" },
              { label: "To" },
              { label: "Reason" },
              { label: "Added by" },
              { label: "Actions", hidden: true, align: "end" },
            ]}
          >
            {items.map((l) => (
              <Row key={l.id}>
                <Cell className="h-[60px]">
                  <Person name={l.full_name} />
                </Cell>
                <Cell className="font-mono whitespace-nowrap">{dateOnly(l.starts_at)}</Cell>
                <Cell className="font-mono whitespace-nowrap">{dateOnly(lastLeaveDay(l.ends_at))}</Cell>
                <Cell>{l.note || <span className="text-mute">—</span>}</Cell>
                <Cell className="text-mute2">{l.added_by_name ?? "—"}</Cell>
                <Cell className="text-right">
                  <LeaveMenu id={l.id} name={l.full_name} />
                </Cell>
              </Row>
            ))}
          </DataTable>
        )}
      </Loaded>
    </>
  );
}
