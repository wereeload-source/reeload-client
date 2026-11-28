"use client";
import { Card, Separator } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import { Brand } from "@/components/shared/brand";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { useReceipt } from "@/hooks/money/receipt/use-receipt";
import { inr, longDay } from "@/lib/format";
import { METHOD_LABEL, type Receipt } from "@/lib/types";
import { PrintButton } from "./print";

function Line({ label, value, strong }: { label: string; value: React.ReactNode; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 text-sm ${strong ? "font-semibold" : ""}`}>
      <span className={strong ? "" : "text-mute"}>{label}</span>
      <span className="font-mono">{value}</span>
    </div>
  );
}

function ReceiptCard({ rc }: { rc: Receipt }) {
  const p = rc.payment;
  return (
    <Card className="gap-5 p-8 print:border-0">
      <div className="flex items-start justify-between gap-4">
        <Brand small onLight />
        <div className="text-right">
          <div className="font-display text-lg font-bold">Payment receipt</div>
          <div className="font-mono text-xs text-mute">{rc.receipt_no}</div>
        </div>
      </div>
      <div className="text-sm">
        <div className="font-semibold">{rc.client_name}</div>
        <div className="text-mute">
          Job {rc.job_code} · {rc.city}
        </div>
      </div>
      <Separator />
      <div className="flex flex-col gap-2">
        <Line label="Received on" value={longDay(p.received_at)} />
        <Line label="Paid by" value={METHOD_LABEL[p.method]} />
        {p.reference && <Line label="Reference" value={p.reference} />}
        <Line label={p.is_advance ? "Advance" : "Payment"} value={inr(p.amount)} strong />
      </div>
      <Separator />
      <div className="flex flex-col gap-2">
        <Line label="Agreed amount" value={inr(rc.job_totals.agreed_amount)} />
        <Line label="Approved changes" value={inr(rc.job_totals.approved_changes ?? 0)} />
        <Line label="Received so far" value={inr(rc.job_totals.received)} />
        <Line label="Balance" value={inr(rc.job_totals.balance)} strong />
      </div>
      <p className="m-0 text-xs text-mute">
        Issued {longDay(rc.issued_at)}
        {p.received_by ? ` · recorded by ${p.received_by}` : ""}. Thank you for your payment.
      </p>
    </Card>
  );
}

/** A payment receipt to print or save as PDF: /payments/receipt?id=<payment id>. */
export function ReceiptScreen() {
  const id = useSearchParams().get("id") ?? "";
  const receipt = useReceipt(id);
  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-4">
      <div className="flex justify-between gap-2 print:hidden">
        <LinkButton href="/payments" variant="ghost" size="sm">
          Back to the ledger
        </LinkButton>
        {receipt.data && <PrintButton />}
      </div>
      <Loaded query={receipt} notFound="This receipt does not exist.">
        {(rc) => <ReceiptCard rc={rc} />}
      </Loaded>
    </div>
  );
}
