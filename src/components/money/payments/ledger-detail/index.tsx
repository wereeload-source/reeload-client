import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { LinkButton } from "@/components/shared/link-button";
import { BalanceChip, DetailCard, StatTile, StatTiles } from "@/components/ui";
import { day, inr, num } from "@/lib/format";
import { receiptHref } from "@/lib/links";
import { type JobPayments, METHOD_LABEL } from "@/lib/types";

/** One job's money: four summary tiles and its payments, each with a printable receipt. */
export function LedgerDetail({ detail }: { detail: JobPayments }) {
  const { summary, payments } = detail;
  const balance = num(summary.balance);
  const changes = num(summary.approved_changes);

  return (
    <DetailCard
      title={
        <>
          {summary.client_name} <span className="font-mono text-sm font-normal text-mute">{summary.code}</span>
        </>
      }
      aside={<BalanceChip balance={balance} />}
    >
      <StatTiles>
        <StatTile label="Total agreed" value={inr(summary.agreed_amount)} />
        <StatTile label="Approved changes" value={`${changes >= 0 ? "+" : ""}${inr(summary.approved_changes ?? 0)}`} />
        <StatTile label="Received" value={inr(summary.received)} tone="ok" />
        <StatTile label="Balance" value={inr(Math.max(balance, 0))} tone={balance <= 0 ? "ok" : "warn"} />
      </StatTiles>
      <DataTable
        label="Payments"
        minWidth={480}
        isEmpty={!payments.length}
        empty="No payments recorded yet."
        columns={[
          { label: "Date" },
          { label: "Type" },
          { label: "Reference" },
          { label: "Amount", align: "end" },
          { label: "Receipt", hidden: true, align: "end" },
        ]}
      >
        {payments.map((p, i) => (
          <Row key={p.id}>
            <Cell className="font-mono text-[13px] whitespace-nowrap">{day(p.received_at)}</Cell>
            <Cell>
              {p.is_advance ? "Advance" : i === payments.length - 1 && balance <= 0 ? "Balance" : "Part payment"} · {METHOD_LABEL[p.method]}
            </Cell>
            <Cell className="font-mono text-[13px] text-mute2">{p.reference ?? "—"}</Cell>
            <Cell className="text-right font-mono">{inr(p.amount)}</Cell>
            <Cell className="text-right">
              <LinkButton href={receiptHref(p.id)} variant="ghost" size="sm" className="text-info">
                Print receipt
              </LinkButton>
            </Cell>
          </Row>
        ))}
      </DataTable>
    </DetailCard>
  );
}
