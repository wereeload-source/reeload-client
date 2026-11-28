import { Cell, type Column, DataTable, Row } from "@/components/shared/data-table";
import { Dash, Note, Panel, StatusChip, TwoLine } from "@/components/ui";
import { dayTime, inr } from "@/lib/format";
import { jobHref } from "@/lib/links";
import { type Job, liveAssignment } from "@/lib/types";

/** All matching jobs; the Agreed column only for roles that see money. */
export function JobsTable({ jobs, total, showMoney }: { jobs: Job[]; total: number; showMoney: boolean }) {
  const columns: Column[] = [
    { label: "Job" },
    { label: "Client" },
    { label: "City" },
    { label: "Shoot" },
    { label: "Reelmaker" },
    { label: "Status" },
  ];
  if (showMoney) columns.push({ label: "Agreed", align: "end" });

  return (
    <Panel>
      <DataTable label="Clients" minWidth={760} isEmpty={!jobs.length} empty="No clients match." columns={columns}>
        {jobs.map((j) => (
          <Row key={j.id} href={jobHref(j.id)}>
            <Cell className="font-mono text-[13px] font-medium whitespace-nowrap text-rec">{j.code}</Cell>
            <Cell>
              <TwoLine title={j.client_name} sub={j.client_phone} mono />
            </Cell>
            <Cell>{j.city}</Cell>
            <Cell className="whitespace-nowrap">{j.starts_at ? dayTime(j.starts_at) : <span className="text-mute">Not set</span>}</Cell>
            <Cell>{liveAssignment(j)?.full_name ?? <Dash />}</Cell>
            <Cell>
              <StatusChip status={j.status} />
            </Cell>
            {showMoney ? <Cell className="text-right font-mono">{inr(j.agreed_amount)}</Cell> : null}
          </Row>
        ))}
      </DataTable>
      {total > jobs.length && (
        <Note>
          Showing {jobs.length} of {total}. Narrow the search to see the rest.
        </Note>
      )}
    </Panel>
  );
}
