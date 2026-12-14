import { Timer } from "lucide-react";
import { Details, Panel, TONE_TEXT } from "@/components/ui";
import { endOf } from "@/lib/format";
import { deadline, deadlineLabels } from "@/lib/jobs/journey";
import type { Deadlines, Job, UploadRow } from "@/lib/types";

/** When the raw files and the edited reels are due, and whether they came in time. */
export function DeadlinesCard({ job, deadlines, uploads }: { job: Job; deadlines: Deadlines; uploads: UploadRow[] }) {
  const labels = deadlineLabels(endOf(job.starts_at as string, job.duration_minutes ?? 0), deadlines);
  const line = (due: string, kind: UploadRow["kind"]) => {
    const d = deadline(
      due,
      uploads.filter((u) => u.kind === kind && u.status === "complete"),
    );
    return <span className={TONE_TEXT[d.tone]}>{d.text}</span>;
  };
  return (
    <Panel title="Deadlines" icon={Timer}>
      <Details
        items={[
          { label: labels.raw, value: line(deadlines.raw_due, "raw") },
          { label: labels.edited, value: line(deadlines.edited_due, "edited") },
        ]}
      />
    </Panel>
  );
}
