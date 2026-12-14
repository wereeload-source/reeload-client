import Link from "next/link";
import { Cell, type Column, DataTable, Row } from "@/components/shared/data-table";
import { Chip, type Tone, TwoLine } from "@/components/ui";
import { clock, phone, shortDate } from "@/lib/format";
import { jobHref, newJobHref } from "@/lib/links";
import { type ContactOutcome, type ContactRow, OUTCOME_LABEL } from "@/lib/types";

const TONE: Record<ContactOutcome, Tone> = { approved: "ok", rejected: "bad", follow_up: "warn", spoken: "info" };

const repeat = (jobs: number) => (jobs > 0 ? `Repeat client · ${jobs} ${jobs === 1 ? "job" : "jobs"}` : "New client");

/** The calls in the chosen days; the admin also sees who made each one. */
export function CallsTable({ rows, showDay, showBy }: { rows: ContactRow[]; showDay: boolean; showBy: boolean }) {
  const columns: Column[] = [
    { label: "Time" },
    { label: "Client" },
    { label: "Phone" },
    { label: "Outcome" },
    { label: "Note" },
    { label: "Job" },
  ];
  if (showBy) columns.push({ label: "By" });
  return (
    <DataTable framed label="Calls" minWidth={820} isEmpty={!rows.length} empty="No calls match." columns={columns}>
      {rows.map((r) => (
        <Row key={r.id}>
          <Cell className="h-[60px] font-mono text-[13px] whitespace-nowrap">
            {showDay ? `${shortDate(r.created_at)}, ` : ""}
            {clock(r.created_at)}
          </Cell>
          <Cell>
            <TwoLine title={r.client_name} sub={repeat(r.client_jobs ?? 0)} />
          </Cell>
          <Cell className="font-mono text-[13px] whitespace-nowrap">{phone(r.phone)}</Cell>
          <Cell>
            <Chip tone={TONE[r.outcome]} dot>
              {OUTCOME_LABEL[r.outcome]}
            </Chip>
          </Cell>
          <Cell className="max-w-72 text-mute2">{r.note}</Cell>
          <Cell className="whitespace-nowrap">
            {r.job ? (
              <Link href={jobHref(r.job.id)} className="font-mono text-[13px] font-medium text-brand-700">
                {r.job.code}
              </Link>
            ) : r.outcome === "approved" && r.client_id ? (
              <Link href={newJobHref(r.client_id)} className="text-[13px] font-medium text-brand-700">
                Create job
              </Link>
            ) : null}
          </Cell>
          {showBy ? <Cell className="whitespace-nowrap">{r.salesperson_name}</Cell> : null}
        </Row>
      ))}
    </DataTable>
  );
}
