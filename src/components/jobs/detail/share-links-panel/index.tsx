import { Link2 } from "lucide-react";
import { RevokeLink } from "@/components/jobs/detail/actions";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Panel, type Tone } from "@/components/ui";
import { day } from "@/lib/format";
import type { ShareLink } from "@/lib/types";

const STATE: Record<ShareLink["state"], { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "ok" },
  revoked: { label: "Revoked", tone: "bad" },
  expired: { label: "Expired", tone: "neutral" },
};

/** Client download links made for this job; active ones can be revoked. */
export function ShareLinksPanel({ links }: { links: ShareLink[] }) {
  return (
    <Panel title="Client download links" icon={Link2}>
      <DataTable
        label="Client download links"
        minWidth={560}
        columns={[
          { label: "Created" },
          { label: "By" },
          { label: "Expires" },
          { label: "Raw files" },
          { label: "State" },
          { label: "Revoke", hidden: true, align: "end" },
        ]}
      >
        {links.map((l) => (
          <Row key={l.id}>
            <Cell className="font-mono text-[13px]">{day(l.created_at)}</Cell>
            <Cell>{l.created_by_name}</Cell>
            <Cell className="font-mono text-[13px]">{day(l.expires_at)}</Cell>
            <Cell>{l.include_raw ? "Yes" : "No"}</Cell>
            <Cell>
              <Chip tone={(STATE[l.state] ?? STATE.expired).tone}>{(STATE[l.state] ?? STATE.expired).label}</Chip>
            </Cell>
            <Cell className="text-right">{l.state === "active" && <RevokeLink id={l.id} />}</Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
