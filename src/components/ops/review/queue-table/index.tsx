import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { LinkButton } from "@/components/shared/link-button";
import { TwoLine } from "@/components/ui";
import { dateClock, shortDate, timeRange } from "@/lib/format";
import { jobHref } from "@/lib/links";
import type { ReviewRow } from "@/lib/types";

export type ReviewView = "ready" | "overdue" | "released";

const EMPTY: Record<ReviewView, string> = {
  ready: "No files are waiting for review.",
  overdue: "No uploads are overdue.",
  released: "Nothing has been released yet.",
};

const overdueText = (j: ReviewRow) => (j.raw_overdue ? `Raw was due ${dateClock(j.raw_due)}` : `Edited was due ${dateClock(j.edited_due)}`);

/** The shoots in one review view, with a way into each job. */
export function ReviewTable({ rows, view }: { rows: ReviewRow[]; view: ReviewView }) {
  return (
    <DataTable
      framed
      label="Files"
      minWidth={860}
      isEmpty={!rows.length}
      empty={EMPTY[view]}
      columns={[
        { label: "Job ID" },
        { label: "Client" },
        { label: "Reelmaker" },
        { label: "Files" },
        { label: view === "overdue" ? "Overdue" : "Uploaded" },
        { label: "Raw deletes" },
        { label: "Open", hidden: true, align: "end" },
      ]}
    >
      {rows.map((j) => (
        <Row key={j.id} href={jobHref(j.id)}>
          <Cell className="h-[60px] font-mono text-[13px] font-medium whitespace-nowrap">{j.code}</Cell>
          <Cell>
            <TwoLine
              title={j.client_name}
              sub={`${shortDate(j.starts_at)}, ${timeRange(j.starts_at, j.duration_minutes)} · ${j.area || j.city}`}
            />
          </Cell>
          <Cell className="whitespace-nowrap">{j.reelmaker ?? <span className="text-mute">—</span>}</Cell>
          <Cell className="whitespace-nowrap">
            Raw {j.raw_files} · Edited {j.edited_files}
          </Cell>
          <Cell className={`font-mono whitespace-nowrap ${view === "overdue" ? "text-badt" : ""}`}>
            {view === "overdue" ? overdueText(j) : dateClock(j.uploaded_at)}
          </Cell>
          <Cell className="font-mono whitespace-nowrap">{shortDate(j.raw_deletes_at)}</Cell>
          <Cell className="text-right">
            <LinkButton href={jobHref(j.id)} variant="outline" size="sm" aria-label={`Review ${j.code}`}>
              {view === "ready" ? "Review" : "Open"}
            </LinkButton>
          </Cell>
        </Row>
      ))}
    </DataTable>
  );
}
