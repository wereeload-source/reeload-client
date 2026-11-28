import { Cell, type Column, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Panel, type Tone } from "@/components/ui";
import { time } from "@/lib/format";
import { type ContactOutcome, type ContactRow, OUTCOME_LABEL } from "@/lib/types";

const TONE: Record<ContactOutcome, Tone> = { approved: "ok", rejected: "bad", follow_up: "info", spoken: "neutral" };

/** The day's calls; the admin also sees who made each one. */
export function CallsTable({ rows, showBy }: { rows: ContactRow[]; showBy: boolean }) {
  const columns: Column[] = [{ label: "Time" }, { label: "Client" }, { label: "Phone" }, { label: "Outcome" }, { label: "Note" }];
  if (showBy) columns.push({ label: "By" });
  return (
    <Panel title="Calls">
      <DataTable label="Calls" minWidth={640} isEmpty={!rows.length} empty="No calls logged on this day." columns={columns}>
        {rows.map((r) => (
          <Row key={r.id}>
            <Cell className="font-mono text-[13px] text-mute">{time(r.created_at)}</Cell>
            <Cell className="font-semibold">{r.client_name}</Cell>
            <Cell className="font-mono text-[13px]">{r.phone}</Cell>
            <Cell>
              <Chip tone={TONE[r.outcome]}>{OUTCOME_LABEL[r.outcome]}</Chip>
            </Cell>
            <Cell className="text-mute">{r.note}</Cell>
            {showBy ? <Cell>{r.salesperson_name}</Cell> : null}
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
