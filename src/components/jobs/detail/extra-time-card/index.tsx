import { Clock } from "lucide-react";
import { Chip, Details, Panel } from "@/components/ui";
import { clock, duration } from "@/lib/format";
import type { JobExtraTime } from "@/lib/types";

/** Minutes worked beyond the booking. No amounts here: Sales decides about charging. */
export function ExtraTimeCard({ rows }: { rows: JobExtraTime[] }) {
  return (
    <Panel
      title="Extra time"
      icon={Clock}
      aside={
        rows.some((r) => r.with_sales) && (
          <Chip tone="warn" dot>
            With Sales
          </Chip>
        )
      }
    >
      {rows.map((r) => (
        <Details
          key={r.id}
          items={[
            { label: "Added", value: duration(r.minutes) },
            { label: "By", value: `${r.added_by_name ?? "Someone"} · ${clock(r.created_at)}` },
            !!r.note && { label: "Note", value: r.note },
          ]}
        />
      ))}
      <p className="m-0 text-xs leading-4 text-mute">Sales decides whether to charge. Operations does not see amounts.</p>
    </Panel>
  );
}
