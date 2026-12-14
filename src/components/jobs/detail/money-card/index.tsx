import { IndianRupee } from "lucide-react";
import { Panel } from "@/components/ui";
import { dateOnly, inr, num } from "@/lib/format";
import { type JobPayments, METHOD_LABEL } from "@/lib/types";

function Line({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-mute">{label}</dt>
      <dd className={`m-0 font-mono ${className}`}>{value}</dd>
    </div>
  );
}

/**
 * Agreed, changes, received and balance for one job, with its payments under. `pending` is a price
 * change still with Admin; `children` is what Sales may do about money.
 */
export function MoneyCard({ money, pending, children }: { money: JobPayments; pending?: number; children?: React.ReactNode }) {
  const balance = num(money.summary.balance);
  return (
    <Panel title="Money" icon={IndianRupee} aside="Sales · Accounts · Admin">
      <dl className="m-0 flex flex-col gap-2 text-[13px]">
        <Line label="Agreed amount" value={inr(money.summary.agreed_amount)} />
        <Line label="Approved changes" value={inr(money.summary.approved_changes ?? 0)} />
        {!!pending && <Line label="Pending change" value={`${pending < 0 ? "−" : "+"} ${inr(Math.abs(pending))}`} className="text-warn" />}
        <Line label="Received" value={inr(money.summary.received)} className="text-ok" />
        <div className="mt-1 flex justify-between gap-3 border-t border-line pt-3 font-semibold">
          <dt>Balance</dt>
          <dd className={`m-0 font-mono ${balance > 0 ? "text-bad" : ""}`}>{inr(money.summary.balance)}</dd>
        </div>
      </dl>
      <div className="border-t border-line pt-3">
        <div className="text-[11px] font-semibold tracking-wide text-mute uppercase">Payments</div>
        {money.payments.length === 0 ? (
          <p className="m-0 mt-2 text-[13px] text-mute">No payments yet.</p>
        ) : (
          <ul className="m-0 mt-2 flex list-none flex-col gap-2 p-0 text-[13px]">
            {money.payments.map((p) => (
              <li key={p.id} className="flex justify-between gap-3">
                <span className="min-w-0">
                  <span className="block font-medium">
                    {p.is_advance ? "Advance" : "Payment"} · {METHOD_LABEL[p.method]}
                  </span>
                  <span className="block font-mono text-xs break-words text-mute">
                    {dateOnly(p.received_at)}
                    {p.reference ? ` · ${p.reference}` : ""}
                  </span>
                </span>
                <span className="font-mono">{inr(p.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {children}
    </Panel>
  );
}
