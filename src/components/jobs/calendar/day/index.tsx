import { CalendarDays } from "lucide-react";
import { ShootsTable } from "@/components/shared/shoots-table";
import { Panel } from "@/components/ui";
import { longDay } from "@/lib/format";
import type { Job } from "@/lib/types";

/** One day's shoots as a card. `date` is YYYY-MM-DD in India time. */
export function CalendarDay({ date, jobs }: { date: string; jobs: Job[] }) {
  const title = longDay(`${date}T12:00:00+05:30`);
  return (
    <Panel title={title} icon={CalendarDays} aside={`${jobs.length} ${jobs.length === 1 ? "shoot" : "shoots"}`}>
      <ShootsTable label={`Shoots on ${title}`} jobs={jobs} showCode />
    </Panel>
  );
}
