import { ShieldCheck } from "lucide-react";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Panel, TwoLine } from "@/components/ui";
import { time } from "@/lib/format";
import { jobHref } from "@/lib/links";
import type { CheckinPending } from "@/lib/types";

/** Reelmakers on site waiting for the client's WhatsApp code. */
export function CheckinsPanel({ checkins }: { checkins: CheckinPending[] }) {
  return (
    <Panel title="Waiting for a check-in code" icon={ShieldCheck}>
      <DataTable
        label="Check-ins waiting"
        minWidth={560}
        columns={[{ label: "Job" }, { label: "Reelmaker" }, { label: "Asked at" }, { label: "Release", align: "end" }]}
      >
        {checkins.map((c) => (
          <Row key={c.checkin_id} href={jobHref(c.job_id)}>
            <Cell className="font-mono text-[13px] font-medium text-brand">{c.code}</Cell>
            <Cell>
              <TwoLine title={c.reelmaker} sub={`${c.city} · ${c.otp_sends} ${c.otp_sends === 1 ? "code" : "codes"} sent`} />
            </Cell>
            <Cell className="font-mono text-[13px]">{time(c.requested_at)}</Cell>
            <Cell className="text-right">
              {c.release_in_seconds > 0 ? (
                <span className="text-[13px] text-mute">Operations can release in {Math.ceil(c.release_in_seconds / 60)} min</span>
              ) : (
                <Chip tone="warn">Operations can release now</Chip>
              )}
            </Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
