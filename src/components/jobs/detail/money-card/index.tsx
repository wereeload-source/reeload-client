import { BalanceChip, DetailCard, Ledger, Note } from "@/components/ui";
import { day, inr, num } from "@/lib/format";
import { type JobPayments, METHOD_LABEL } from "@/lib/types";

/** Agreed, changes, received and balance for one job, with its payments listed under. */
export function MoneyCard({ money }: { money: JobPayments }) {
  const balance = num(money.summary.balance);
  return (
    <>
      <DetailCard title="Money" size="md" aside={<BalanceChip balance={balance} />}>
        <Ledger
          rows={[
            { label: "Agreed", value: inr(money.summary.agreed_amount) },
            { label: "Approved changes", value: inr(money.summary.approved_changes ?? 0) },
            { label: "Received", value: inr(money.summary.received), className: "text-ok" },
          ]}
          total={{ label: "Balance due", value: inr(Math.max(balance, 0)) }}
        />
        {money.payments.length > 0 && (
          <ul className="m-0 flex list-none flex-col gap-2 border-t border-line2 p-0 pt-3 text-[13px]">
            {money.payments.map((p) => (
              <li key={p.id} className="flex justify-between gap-3">
                <span>
                  <span className="font-mono">{day(p.received_at)}</span> · {METHOD_LABEL[p.method]}
                  {p.is_advance ? " · advance" : ""}
                </span>
                <span className="font-mono">{inr(p.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </DetailCard>
      <Note className="px-1 text-xs">
        Price changes need admin approval and are written to the audit log. Operations never sees these amounts.
      </Note>
    </>
  );
}
