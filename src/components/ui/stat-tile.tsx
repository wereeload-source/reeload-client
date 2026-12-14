import { TONE, type Tone } from "./tone";

/** A small tinted tile with a label and a mono value (money summaries). */
export function StatTile({ label, value, tone }: { label: string; value: React.ReactNode; tone?: Tone }) {
  return (
    <div className={`rounded-lg border p-3.5 ${tone ? TONE[tone] : "border-line bg-sub text-ink"}`}>
      <div className="text-xs font-semibold text-mute2">{label}</div>
      <div className="mt-1 font-mono text-xl font-medium">{value}</div>
    </div>
  );
}

/** A wrapping grid of StatTiles. */
export function StatTiles({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">{children}</div>;
}
