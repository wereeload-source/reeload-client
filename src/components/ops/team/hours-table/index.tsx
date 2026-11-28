import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Panel, Person } from "@/components/ui";
import type { HoursRow, Reelmaker } from "@/lib/types";

/** Every reelmaker with this month's shoots and hours (booked plus extra). */
export function HoursTable({ reelmakers, hours }: { reelmakers: Reelmaker[]; hours: HoursRow[] }) {
  const byId = new Map(hours.map((h) => [h.reelmaker_id, h]));
  return (
    <Panel title="Hours this month">
      <DataTable
        label="Reelmaker hours"
        minWidth={620}
        isEmpty={!reelmakers.length}
        empty="No reelmakers yet. Admin adds them under Users."
        columns={[
          { label: "Reelmaker" },
          { label: "Type" },
          { label: "Phone" },
          { label: "Shoots", align: "end" },
          { label: "Hours", align: "end" },
        ]}
      >
        {reelmakers.map((r) => {
          const h = byId.get(r.id);
          return (
            <Row key={r.id}>
              <Cell>
                <Person name={r.full_name} sub={r.base_city} />
              </Cell>
              <Cell>
                <span className="flex items-center gap-2">
                  {r.kind === "full_time" ? "Full-time" : "Freelance"} {!r.active && <Chip>Inactive</Chip>}
                </span>
              </Cell>
              <Cell className="font-mono text-[13px]">{r.phone}</Cell>
              <Cell className="text-right font-mono">{h?.shoots ?? 0}</Cell>
              <Cell className="text-right font-mono">
                {h?.total_hours ?? 0} h{(h?.extra_hours ?? 0) > 0 && <span className="text-mute"> (incl. {h!.extra_hours} h extra)</span>}
              </Cell>
            </Row>
          );
        })}
      </DataTable>
    </Panel>
  );
}
