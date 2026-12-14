"use client";
import { Button } from "@heroui/react";
import { useState } from "react";
import { UploadOnBehalf } from "@/components/ops/review/upload-on-behalf";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { LinkButton } from "@/components/shared/link-button";
import { TwoLine } from "@/components/ui";
import { dateClock, shortDate, timeRange } from "@/lib/format";
import { jobHref } from "@/lib/links";
import { lateness } from "@/lib/ops/overdue";
import type { ReviewRow } from "@/lib/types";

export type ReviewView = "ready" | "overdue" | "released";

const EMPTY: Record<ReviewView, string> = {
  ready: "No files are waiting for review.",
  overdue: "No uploads are overdue.",
  released: "Nothing has been released yet.",
};

const where = (j: ReviewRow) => `${shortDate(j.starts_at)}, ${timeRange(j.starts_at, j.duration_minutes)} · ${j.area || j.city}`;

const code = "h-[60px] font-mono text-[13px] font-medium whitespace-nowrap";

/** Late uploads: what is missing, by how long, and a way to send it for the reelmaker. */
function OverdueTable({ rows }: { rows: ReviewRow[] }) {
  // Kept as the row itself, so the dialog stays up once the job leaves the list.
  const [target, setTarget] = useState<ReviewRow | null>(null);
  return (
    <>
      <DataTable
        framed
        label="Overdue uploads"
        minWidth={860}
        isEmpty={!rows.length}
        empty={EMPTY.overdue}
        columns={[
          { label: "Job ID" },
          { label: "Client" },
          { label: "Reelmaker" },
          { label: "Missing" },
          { label: "Was due" },
          { label: "Late by" },
          { label: "Upload", hidden: true, align: "end" },
        ]}
      >
        {rows.map((j) => {
          const late = lateness(j);
          return (
            <Row key={j.id} href={jobHref(j.id)} className="bg-bads">
              <Cell className={code}>{j.code}</Cell>
              <Cell>
                <TwoLine title={j.client_name} sub={where(j)} />
              </Cell>
              <Cell className="whitespace-nowrap">{j.reelmaker ?? <span className="text-mute">—</span>}</Cell>
              <Cell className="whitespace-nowrap">{late.missing}</Cell>
              <Cell className="font-mono whitespace-nowrap">{dateClock(late.due)}</Cell>
              <Cell className="font-mono whitespace-nowrap text-badt">{late.late}</Cell>
              <Cell className="text-right">
                {j.reelmaker_id && (
                  <Button size="sm" variant="outline" aria-label={`Upload on behalf for ${j.code}`} onPress={() => setTarget(j)}>
                    Upload on behalf
                  </Button>
                )}
              </Cell>
            </Row>
          );
        })}
      </DataTable>
      {target && <UploadOnBehalf key={target.id} row={target} onClose={() => setTarget(null)} />}
    </>
  );
}

/** The shoots in one review view, with a way into each job. */
export function ReviewTable({ rows, view }: { rows: ReviewRow[]; view: ReviewView }) {
  if (view === "overdue") return <OverdueTable rows={rows} />;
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
        { label: "Uploaded" },
        { label: "Raw deletes" },
        { label: "Open", hidden: true, align: "end" },
      ]}
    >
      {rows.map((j) => (
        <Row key={j.id} href={jobHref(j.id)}>
          <Cell className={code}>{j.code}</Cell>
          <Cell>
            <TwoLine title={j.client_name} sub={where(j)} />
          </Cell>
          <Cell className="whitespace-nowrap">{j.reelmaker ?? <span className="text-mute">—</span>}</Cell>
          <Cell className="whitespace-nowrap">
            Raw {j.raw_files} · Edited {j.edited_files}
          </Cell>
          <Cell className="font-mono whitespace-nowrap">{dateClock(j.uploaded_at)}</Cell>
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
