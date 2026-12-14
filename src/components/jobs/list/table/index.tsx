import { Cell, type Column, DataTable, Row } from "@/components/shared/data-table";
import { RowMenu } from "@/components/shared/row-menu";
import { StatusChip, TwoLine } from "@/components/ui";
import { fullDate, inr, num, timeRange } from "@/lib/format";
import { filesText } from "@/lib/jobs/status";
import { editJobHref, jobHref } from "@/lib/links";
import { type Job, liveAssignment, type Role } from "@/lib/types";

/**
 * One page of jobs. Sales get money columns; Operations get the reelmaker and files, and late uploads
 * tint the row; an admin gets both.
 */
export function JobsTable({ jobs, role }: { jobs: Job[]; role: Role }) {
  const sales = role === "sales";
  const money = sales || role === "admin";
  const columns: Column[] = [{ label: "Job ID" }, { label: "Client" }, { label: "Shoot date" }];
  if (!sales) columns.push({ label: "Reelmaker" });
  columns.push({ label: "Status" });
  if (!sales) columns.push({ label: "Files" });
  if (money) columns.push({ label: "Agreed", align: "end" });
  if (sales) columns.push({ label: "Balance", align: "end" });
  columns.push({ label: "Actions", align: "end", hidden: true });

  return (
    <DataTable framed label="Jobs" minWidth={sales ? 760 : 900} isEmpty={!jobs.length} empty="No jobs match." columns={columns}>
      {jobs.map((j) => {
        const reelmaker = liveAssignment(j)?.full_name;
        const files = filesText(j.files_state);
        const draft = j.status === "draft" || j.status === "lead";
        return (
          <Row key={j.id} href={jobHref(j.id)} className={!sales && files.late ? "bg-bads" : ""}>
            <Cell className="h-[60px] font-mono text-[13px] font-medium whitespace-nowrap">{j.code}</Cell>
            <Cell>
              <TwoLine title={j.client_name} sub={j.city} />
            </Cell>
            <Cell className="whitespace-nowrap">
              {j.starts_at ? (
                <TwoLine title={fullDate(j.starts_at)} sub={timeRange(j.starts_at, j.duration_minutes)} />
              ) : (
                <span className="text-mute">Not set</span>
              )}
            </Cell>
            {!sales ? <Cell className="whitespace-nowrap">{reelmaker ?? <span className="text-mute">Not assigned</span>}</Cell> : null}
            <Cell>
              <StatusChip status={j.status} />
            </Cell>
            {!sales ? (
              <Cell className={`whitespace-nowrap ${files.late ? "font-medium text-badt" : "text-mute2"}`}>{files.text}</Cell>
            ) : null}
            {money ? <Cell className="text-right font-mono">{inr(j.agreed_amount)}</Cell> : null}
            {sales ? <Cell className={`text-right font-mono ${num(j.balance) > 0 ? "" : "text-mute"}`}>{inr(j.balance)}</Cell> : null}
            <Cell className="text-right">
              <RowMenu
                label={`Actions for ${j.code}`}
                actions={[
                  { id: "open", label: "Open job", href: jobHref(j.id) },
                  money && draft && { id: "edit", label: "Edit job", href: editJobHref(j.id) },
                  !sales && !reelmaker && j.status === "confirmed" && { id: "assign", label: "Assign reelmaker", href: "/assign" },
                ]}
              />
            </Cell>
          </Row>
        );
      })}
    </DataTable>
  );
}
