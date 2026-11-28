import { Card } from "@heroui/react";
import { TONE_TEXT, type Tone } from "./tone";

/** A key number card: label, big value, coloured note. */
export function Kpi({
  label,
  value,
  note,
  tone = "neutral",
}: {
  label: string;
  value: React.ReactNode;
  note?: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <Card className="gap-2 px-5 py-[18px]">
      <div className="text-[13px] font-medium text-mute">{label}</div>
      <div className="font-display text-[34px] font-bold leading-none tracking-tight whitespace-nowrap">{value}</div>
      {note && <div className={`text-[13px] font-medium ${TONE_TEXT[tone]}`}>{note}</div>}
    </Card>
  );
}

/** A responsive row of KPI cards. */
export function Kpis({ children }: { children: React.ReactNode }) {
  return (
    <section aria-label="Key numbers" className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
      {children}
    </section>
  );
}
