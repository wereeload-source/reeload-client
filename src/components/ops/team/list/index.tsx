import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { RowMenu } from "@/components/shared/row-menu";
import { Chip, Person } from "@/components/ui";
import { dateClock, duration, shortDate } from "@/lib/format";
import { reelmakerHref } from "@/lib/links";
import type { HoursRow, Reelmaker } from "@/lib/types";

/** `hours` is undefined while the month is still loading. */
export function ReelmakerList({ reelmakers, hours }: { reelmakers: Reelmaker[]; hours: HoursRow[] | undefined }) {
  const byId = new Map(hours?.map((h) => [h.reelmaker_id, h.total_hours]));
  return (
    <DataTable
      framed
      label="Reelmakers"
      minWidth={820}
      isEmpty={!reelmakers.length}
      empty="No reelmakers match. Admin adds them under Users."
      columns={[
        { label: "Reelmaker" },
        { label: "Type" },
        { label: "City" },
        { label: "Next shoot" },
        { label: "Hours this month", align: "end" },
        { label: "Status" },
        { label: "Actions", hidden: true, align: "end" },
      ]}
    >
      {reelmakers.map((r) => (
        <Row key={r.id} href={reelmakerHref(r.id)}>
          <Cell className="h-[60px]">
            <Person name={r.full_name} />
          </Cell>
          <Cell>{r.kind === "full_time" ? "Full-time" : "Freelance"}</Cell>
          <Cell>{r.base_city}</Cell>
          <Cell className="font-mono whitespace-nowrap">{r.next_shoot_at ? dateClock(r.next_shoot_at) : "–"}</Cell>
          <Cell className="text-right font-mono whitespace-nowrap">
            {hours ? duration((byId.get(r.id) ?? 0) * 60) : <span className="text-mute">…</span>}
          </Cell>
          <Cell>
            {!r.active ? (
              <Chip>Inactive</Chip>
            ) : r.leave_from ? (
              <Chip dot>Leave {shortDate(r.leave_from)}</Chip>
            ) : (
              <Chip tone="ok" dot>
                Active
              </Chip>
            )}
          </Cell>
          <Cell className="text-right">
            <RowMenu label={`Actions for ${r.full_name}`} actions={[{ id: "open", label: "Open profile", href: reelmakerHref(r.id) }]} />
          </Cell>
        </Row>
      ))}
    </DataTable>
  );
}
