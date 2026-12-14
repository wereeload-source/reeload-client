import { Cell, type Column, DataTable, Row } from "@/components/shared/data-table";
import { RowMenu } from "@/components/shared/row-menu";
import { Dash, TwoLine } from "@/components/ui";
import { dateOnly, inr, phone } from "@/lib/format";
import { clientHref, newJobHref } from "@/lib/links";
import type { ClientRow } from "@/lib/types";

const COLUMNS: Column[] = [
  { label: "Client" },
  { label: "Phone / WhatsApp" },
  { label: "City" },
  { label: "Jobs", align: "end" },
  { label: "Last shoot" },
  { label: "Balance due", align: "end" },
  { label: "Actions", align: "end", hidden: true },
];

export function ClientsTable({ rows, onEdit }: { rows: ClientRow[]; onEdit: (client: ClientRow) => void }) {
  return (
    <DataTable framed label="Clients" minWidth={820} isEmpty={!rows.length} empty="No clients match." columns={COLUMNS}>
      {rows.map((c) => (
        <Row key={c.id} href={clientHref(c.id)}>
          <Cell className="h-[60px]">
            <TwoLine title={c.name} sub={c.contact_name} />
          </Cell>
          <Cell className="font-mono text-[13px] whitespace-nowrap">{phone(c.phone)}</Cell>
          <Cell>{c.city ?? <Dash />}</Cell>
          <Cell className="text-right font-mono">{c.jobs}</Cell>
          <Cell className="font-mono text-[13px] whitespace-nowrap">{c.last_shoot_at ? dateOnly(c.last_shoot_at) : <Dash />}</Cell>
          <Cell className={`text-right font-mono ${c.balance_due > 0 ? "text-bad" : "text-mute"}`}>{inr(c.balance_due)}</Cell>
          <Cell className="text-right">
            <RowMenu
              label={`Actions for ${c.name}`}
              actions={[
                { id: "open", label: "Open client", href: clientHref(c.id) },
                { id: "job", label: "Create job", href: newJobHref(c.id) },
                { id: "edit", label: "Edit client", onAction: () => onEdit(c) },
              ]}
            />
          </Cell>
        </Row>
      ))}
    </DataTable>
  );
}
