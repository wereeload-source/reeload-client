import { Kpi, Kpis } from "@/components/ui";
import type { ContactOutcome, ContactRow } from "@/lib/types";

/** The day's totals by outcome. */
export function CallKpis({ rows }: { rows: ContactRow[] }) {
  const n = (o: ContactOutcome) => rows.filter((r) => r.outcome === o).length;
  return (
    <Kpis>
      <Kpi label="Spoken" value={rows.length} />
      <Kpi label="Approved" value={n("approved")} tone="ok" note="Ready to become jobs" />
      <Kpi label="Rejected" value={n("rejected")} tone="bad" />
      <Kpi label="Follow-ups" value={n("follow_up")} tone="info" />
    </Kpis>
  );
}
