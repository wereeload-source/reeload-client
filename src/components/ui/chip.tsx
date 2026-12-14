import { Chip as HeroChip } from "@heroui/react";
import { jobStatusText, jobTone } from "@/lib/jobs/status";
import { TONE, TONE_DOT, type Tone } from "./tone";

/** A status pill: soft colour, thin border, and a dot when it names a state. */
export function Chip({
  children,
  tone = "neutral",
  dot,
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <HeroChip
      size="sm"
      variant="soft"
      className={`h-[22px] gap-1.5 rounded-full border px-2 text-xs font-medium whitespace-nowrap ${TONE[tone]} ${className}`}
    >
      {dot && <span aria-hidden className={`size-1.5 flex-none rounded-full ${TONE_DOT[tone]}`} />}
      {children}
    </HeroChip>
  );
}

/** A job's status in plain words, in its tone. */
export function StatusChip({ status }: { status: string }) {
  return (
    <Chip tone={jobTone(status)} dot>
      {jobStatusText(status)}
    </Chip>
  );
}

/** "Paid" or "Balance due" for a money balance. */
export function BalanceChip({ balance }: { balance: number }) {
  return balance <= 0 ? <Chip tone="ok">Paid</Chip> : <Chip tone="warn">Balance due</Chip>;
}

/** A job without a reelmaker gets a red pill; otherwise its status. */
export function AssignmentChip({ status, assigned }: { status: string; assigned: boolean }) {
  return assigned ? <StatusChip status={status} /> : <Chip tone="bad">Needs reelmaker</Chip>;
}
