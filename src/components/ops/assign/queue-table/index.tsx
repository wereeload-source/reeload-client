"use client";
import { Button } from "@heroui/react";
import { useState } from "react";
import { AssignDialog } from "@/components/ops/assign/assign-dialog";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, TwoLine } from "@/components/ui";
import { fullDate, timeRange } from "@/lib/format";
import { jobHref } from "@/lib/links";
import { startsInLabel } from "@/lib/ops/queue";
import type { QueueJob } from "@/lib/types";

/** Confirmed shoots with nobody booked, soonest first. Assign opens the picker for that shoot. */
export function QueueTable({ jobs, filtered }: { jobs: QueueJob[]; filtered?: boolean }) {
  // Kept as the job itself, so the dialog stays up while the list reloads without it.
  const [target, setTarget] = useState<QueueJob | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <DataTable
        framed
        label="Unassigned jobs"
        minWidth={820}
        isEmpty={!jobs.length}
        empty={filtered ? "No unassigned jobs match." : "Every confirmed job has a reelmaker."}
        columns={[
          { label: "Job ID" },
          { label: "Client" },
          { label: "Shoot date" },
          { label: "Area" },
          { label: "Starts in" },
          { label: "Assign", align: "end", hidden: true },
        ]}
      >
        {jobs.map((j) => {
          const starts = startsInLabel(j.hours_to_start);
          return (
            <Row key={j.id} href={jobHref(j.id)} className={starts.urgent ? "bg-bads" : ""}>
              <Cell className="h-[60px] font-mono text-[13px] font-medium whitespace-nowrap">{j.code}</Cell>
              <Cell>
                <TwoLine title={j.client_name} sub={j.city} />
                {j.last_release && (
                  <div className="text-xs text-warnt">
                    {j.last_release.reelmaker} {j.last_release.status}
                    {j.last_release.reason ? `: ${j.last_release.reason}` : ""}
                  </div>
                )}
              </Cell>
              <Cell className="whitespace-nowrap">
                <TwoLine title={fullDate(j.starts_at)} sub={timeRange(j.starts_at, j.duration_minutes)} />
              </Cell>
              <Cell>{j.area || <span className="text-mute">—</span>}</Cell>
              <Cell className="whitespace-nowrap">
                {starts.urgent ? (
                  <Chip tone="crit" dot>
                    {starts.text}
                  </Chip>
                ) : (
                  starts.text
                )}
              </Cell>
              <Cell className="text-right">
                <Button
                  size="sm"
                  variant={starts.urgent ? "primary" : "outline"}
                  aria-label={`Assign ${j.code}`}
                  onPress={() => {
                    setTarget(j);
                    setOpen(true);
                  }}
                >
                  Assign
                </Button>
              </Cell>
            </Row>
          );
        })}
      </DataTable>
      {target && <AssignDialog key={target.id} job={target} open={open} onOpenChange={setOpen} />}
    </>
  );
}
