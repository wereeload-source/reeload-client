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
    <Card className="gap-1.5 p-4">
      <div className="text-xs font-medium text-mute">{label}</div>
      <div className="font-mono text-2xl font-medium leading-8 tracking-tight whitespace-nowrap">{value}</div>
      {note && <div className={`text-xs ${TONE_TEXT[tone]}`}>{note}</div>}
    </Card>
  );
}

/** A responsive row of KPI cards. */
export function Kpis({ children }: { children: React.ReactNode }) {
  return (
    <section aria-label="Key numbers" className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
      {children}
    </section>
  );
}
