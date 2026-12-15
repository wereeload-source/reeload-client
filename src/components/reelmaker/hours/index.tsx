"use client";
import { Card } from "@heroui/react";
import { MHeader, MMain } from "@/components/reelmaker/header";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Loaded } from "@/components/shared/loaded";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { useHours } from "@/hooks/ops/team/use-hours";
import { useMyShoots } from "@/hooks/reelmaker/home/use-my-shoots";
import { day, hours as hoursLabel, istDate } from "@/lib/format";
import { acceptedInMonth } from "@/lib/reelmaker/shoots";

const PAST = { when: "past" };
const MONTH_NAME = new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", month: "long", year: "numeric" });

/** The reelmaker's hours for this month: the total and each shoot that counted. */
export function ReelmakerHoursScreen() {
  const month = istDate().slice(0, 7);
  const hours = useHours({ month });
  const past = useMyShoots(PAST);

  return (
    <>
      <MHeader title="My hours" subtitle={MONTH_NAME} back="/m" />
      <MMain>
        <Loaded query={hours} skeleton={<PanelSkeleton height="h-24" />}>
          {({ items }) => {
            const h = items[0];
            return (
              <Card className="gap-1 p-4">
                <div className="text-[13px] text-mute">This month</div>
                <div className="font-display text-[34px] font-bold leading-none">{h?.total_hours ?? 0} h</div>
                <div className="text-[13px] text-mute2">
                  {h?.shoots ?? 0} shoots · includes {h?.extra_hours ?? 0} h extra time
                </div>
              </Card>
            );
          }}
        </Loaded>
        <Loaded query={past} skeleton={<PanelSkeleton height="h-40" />}>
          {(all) => {
            const done = acceptedInMonth(all, month);
            return (
              <Card className="p-4">
                <DataTable
                  label="Shoots this month"
                  minWidth={280}
                  isEmpty={!done.length}
                  empty="No shoots done this month yet."
                  columns={[{ label: "Day" }, { label: "Client" }, { label: "Hours", align: "end" }]}
                >
                  {done.map((s) => (
                    <Row key={s.job_id}>
                      <Cell className="font-mono text-[13px]">{day(s.starts_at)}</Cell>
                      <Cell>{s.client_name}</Cell>
                      <Cell className="text-right font-mono">{hoursLabel((s.duration_minutes ?? 0) + (s.extra_minutes ?? 0))}</Cell>
                    </Row>
                  ))}
                </DataTable>
              </Card>
            );
          }}
        </Loaded>
        <p className="m-0 px-1 text-xs text-mute">Booked time plus extra time. Pay is worked out outside the app.</p>
      </MMain>
    </>
  );
}
