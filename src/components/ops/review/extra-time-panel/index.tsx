import { Timer } from "lucide-react";
import { DecideExtraTime } from "@/components/ops/review/decide-extra-time";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Panel } from "@/components/ui";
import type { ExtraTimeRow } from "@/lib/types";

/** Extra time added on shoots; only the admin decides whether to charge it. */
export function ExtraTimePanel({ rows, canDecide }: { rows: ExtraTimeRow[]; canDecide: boolean }) {
  return (
    <Panel title="Extra time waiting for a decision" icon={Timer}>
      <DataTable
        label="Extra time"
        minWidth={620}
        columns={[{ label: "Job" }, { label: "Time" }, { label: "Added by" }, { label: "Decision", align: "end", hidden: !canDecide }]}
      >
        {rows.map((e) => (
          <Row key={e.id}>
            <Cell>
              <span className="font-mono text-[13px]">{e.code}</span> · {e.client_name}
            </Cell>
            <Cell>
              {e.minutes} min{e.note ? ` · ${e.note}` : ""}
            </Cell>
            <Cell className="text-mute">{e.added_by_name}</Cell>
            <Cell className="text-right">{canDecide && <DecideExtraTime id={e.id} />}</Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
