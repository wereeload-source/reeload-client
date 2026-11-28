import { CalendarOff } from "lucide-react";
import { RemoveLeave } from "@/components/ops/assign/leave";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { colSize, Panel } from "@/components/ui";
import { day } from "@/lib/format";
import type { LeaveRow, Reelmaker } from "@/lib/types";

/** Booked leave; the end is exclusive, so the last day shown is one moment before it. */
export function LeavePanel({ leave, reelmakers }: { leave: LeaveRow[]; reelmakers: Reelmaker[] }) {
  const nameOf = (id: string) => reelmakers.find((r) => r.id === id)?.full_name ?? "Reelmaker";
  return (
    <Panel title="Upcoming leave" icon={CalendarOff} className={colSize("half")}>
      <DataTable
        label="Upcoming leave"
        minWidth={420}
        isEmpty={!leave.length}
        empty="No leave booked."
        columns={[{ label: "Reelmaker" }, { label: "Days" }, { label: "Note" }, { label: "Remove", hidden: true, align: "end" }]}
      >
        {leave.map((l) => (
          <Row key={l.id}>
            <Cell className="font-medium">{l.reelmaker_name ?? nameOf(l.reelmaker_id)}</Cell>
            <Cell className="whitespace-nowrap">
              {day(l.starts_at)} – {day(new Date(new Date(l.ends_at).getTime() - 1).toISOString())}
            </Cell>
            <Cell className="text-mute">{l.note}</Cell>
            <Cell className="text-right">
              <RemoveLeave id={l.id} />
            </Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
