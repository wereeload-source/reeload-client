import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { AssignmentChip, TwoLine } from "@/components/ui";
import { window_ } from "@/lib/format";
import { jobHref } from "@/lib/links";
import { type Job, liveAssignment } from "@/lib/types";

/** Shoots in time order: time, client and city, (job code), reelmaker, status. Rows open the job. */
export function ShootsTable({
  label,
  jobs,
  showCode,
  empty = "No shoots.",
}: {
  label: string;
  jobs: Job[];
  showCode?: boolean;
  empty?: React.ReactNode;
}) {
  const columns = [
    { label: "Time" },
    { label: "Client" },
    ...(showCode ? [{ label: "Job" }] : []),
    { label: "Reelmaker" },
    { label: "Status" },
  ];
  return (
    <DataTable label={label} minWidth={showCode ? 640 : 520} isEmpty={!jobs.length} empty={empty} columns={columns}>
      {jobs.map((j) => {
        const rm = liveAssignment(j)?.full_name;
        return (
          <Row key={j.id} href={jobHref(j.id)}>
            <Cell className="font-mono text-[13px] whitespace-nowrap">{window_(j.starts_at, j.duration_minutes)}</Cell>
            <Cell>
              <TwoLine title={j.client_name} sub={j.city} />
            </Cell>
            {showCode ? <Cell className="font-mono text-[13px] text-mute">{j.code}</Cell> : null}
            <Cell className={rm ? "" : "font-semibold text-bad"}>{rm ?? "Unassigned"}</Cell>
            <Cell>
              <AssignmentChip status={j.status} assigned={!!rm} />
            </Cell>
          </Row>
        );
      })}
    </DataTable>
  );
}
