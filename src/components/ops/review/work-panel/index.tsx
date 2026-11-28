import { ClipboardCheck } from "lucide-react";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Dash, Panel, StatusChip, TwoLine } from "@/components/ui";
import { day, time } from "@/lib/format";
import { jobHref } from "@/lib/links";
import type { ReviewRow } from "@/lib/types";

function Due({ j }: { j: ReviewRow }) {
  if (j.raw_overdue || j.edited_overdue) return <Chip tone="bad">{j.raw_overdue ? "Raw overdue" : "Edited overdue"}</Chip>;
  return (
    <span className="text-[13px] text-mute">
      {j.raw_files ? `Edited by ${day(j.edited_due)}` : `Raw by ${day(j.raw_due)} ${time(j.raw_due)}`}
    </span>
  );
}

/** Shoots whose raw or edited files are due or waiting to be checked. */
export function WorkPanel({ rows }: { rows: ReviewRow[] }) {
  return (
    <Panel title="Shoots with work to check" icon={ClipboardCheck}>
      <DataTable
        label="Shoots with work to check"
        minWidth={760}
        isEmpty={!rows.length}
        empty="No work waiting for review."
        columns={[
          { label: "Client" },
          { label: "Shot" },
          { label: "Reelmaker" },
          { label: "Status" },
          { label: "Raw", align: "end" },
          { label: "Edited", align: "end" },
          { label: "Due" },
        ]}
      >
        {rows.map((j) => (
          <Row key={j.id} href={jobHref(j.id)}>
            <Cell>
              <TwoLine title={j.client_name} sub={`${j.code} · ${j.city}`} mono />
            </Cell>
            <Cell className="font-mono text-[13px]">{day(j.starts_at)}</Cell>
            <Cell>{j.reelmaker ?? <Dash />}</Cell>
            <Cell>
              <StatusChip status={j.status} />
            </Cell>
            <Cell className="text-right font-mono">{j.raw_files}</Cell>
            <Cell className="text-right font-mono">{j.edited_files}</Cell>
            <Cell className="whitespace-nowrap">
              <Due j={j} />
            </Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
