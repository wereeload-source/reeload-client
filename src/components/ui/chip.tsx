import { Chip as HeroChip } from "@heroui/react";
import { statusLabel } from "@/lib/format";
import type { JobStatus } from "@/lib/types";
import { TONE, type Tone } from "./tone";

/** A rounded status pill (HeroUI Chip in the mockup's colours). */
export function Chip({ children, tone = "neutral", className = "" }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <HeroChip size="sm" variant="soft" className={`rounded-full px-2.5 font-semibold whitespace-nowrap ${TONE[tone]} ${className}`}>
      {children}
    </HeroChip>
  );
}

const STATUS_TONE: Record<JobStatus, Tone> = {
  lead: "neutral",
  draft: "neutral",
  confirmed: "info",
  assigned: "warn",
  accepted: "ok",
  reached: "info",
  uploaded: "info",
  released: "ok",
  paid: "ok",
  delivered: "ok",
  closed: "neutral",
  cancelled: "bad",
};

const STATUS_TEXT: Partial<Record<JobStatus, string>> = { assigned: "Awaiting accept" };

/** A job's status in plain words, in its tone. */
export function StatusChip({ status }: { status: string }) {
  return <Chip tone={STATUS_TONE[status as JobStatus] ?? "neutral"}>{STATUS_TEXT[status as JobStatus] ?? statusLabel(status)}</Chip>;
}

/** "Paid" or "Balance due" for a money balance. */
export function BalanceChip({ balance }: { balance: number }) {
  return balance <= 0 ? <Chip tone="ok">Paid</Chip> : <Chip tone="warn">Balance due</Chip>;
}

/** A job without a reelmaker gets a red pill; otherwise its status. */
export function AssignmentChip({ status, assigned }: { status: string; assigned: boolean }) {
  return assigned ? <StatusChip status={status} /> : <Chip tone="bad">Needs reelmaker</Chip>;
}
