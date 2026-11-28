import { Cell, DataTable, Row } from "@/components/shared/data-table";
import type { Contacts } from "@/lib/types";

/** Calls per salesperson: spoken, approved, rejected (and follow-ups). */
export function SalesCountsTable({
  label,
  counts,
  followUps,
  compact,
}: {
  label: string;
  counts: Contacts["counts"];
  followUps?: boolean;
  compact?: boolean;
}) {
  const columns = [
    { label: "Person" },
    { label: "Spoken", align: "end" as const },
    { label: "Approved", align: "end" as const },
    { label: "Rejected", align: "end" as const },
    ...(followUps ? [{ label: "Follow-ups", align: "end" as const }] : []),
  ];
  return (
    <DataTable label={label} minWidth={compact ? 260 : 520} isEmpty={!counts.length} empty="No calls logged." columns={columns}>
      {counts.map((c) => (
        <Row key={c.salesperson_id}>
          <Cell className="font-medium">{c.full_name}</Cell>
          <Cell className="text-right font-mono">{c.spoken}</Cell>
          <Cell className="text-right font-mono text-ok">{c.approved}</Cell>
          <Cell className="text-right font-mono text-bad">{c.rejected}</Cell>
          {followUps ? <Cell className="text-right font-mono">{c.follow_ups}</Cell> : null}
        </Row>
      ))}
    </DataTable>
  );
}
