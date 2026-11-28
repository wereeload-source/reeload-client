import { Hourglass } from "lucide-react";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { colSize, Panel } from "@/components/ui";
import { dayTime } from "@/lib/format";
import { jobHref } from "@/lib/links";
import type { AssignQueue } from "@/lib/types";

/** Jobs offered to a reelmaker who has not accepted or declined yet. */
export function AwaitingReplyPanel({ rows }: { rows: AssignQueue["awaiting_reply"] }) {
  return (
    <Panel title="Waiting for the reelmaker to reply" icon={Hourglass} className={colSize("half")}>
      <DataTable
        label="Waiting for a reply"
        minWidth={420}
        isEmpty={!rows.length}
        empty="No one to chase."
        columns={[{ label: "Job" }, { label: "Client" }, { label: "When" }, { label: "Reelmaker" }]}
      >
        {rows.map((w) => (
          <Row key={w.assignment_id} href={jobHref(w.id)}>
            <Cell className="font-mono text-[13px] whitespace-nowrap text-mute">{w.code}</Cell>
            <Cell className="font-semibold">{w.client_name}</Cell>
            <Cell className="whitespace-nowrap">{dayTime(w.starts_at)}</Cell>
            <Cell>{w.reelmaker}</Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
