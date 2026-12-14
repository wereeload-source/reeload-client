import { Timer } from "lucide-react";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { ExtraTimeDialog } from "@/components/shared/extra-time-dialog";
import { Panel } from "@/components/ui";
import { duration } from "@/lib/format";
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
            <Cell className="text-right">
              {canDecide && (
                <ExtraTimeDialog
                  extraId={e.id}
                  size="sm"
                  description={`${e.code} · ${e.client_name}`}
                  details={[
                    { label: "Extra time", value: <span className="font-mono">+{duration(e.minutes)}</span> },
                    { label: "Added by", value: e.added_by_name },
                    { label: "Note", value: e.note },
                  ]}
                />
              )}
            </Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
