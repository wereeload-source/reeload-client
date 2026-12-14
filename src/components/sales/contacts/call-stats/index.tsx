import { Card } from "@heroui/react";
import type { CallStats as Stats } from "@/lib/types";

const CARDS = [
  { key: "spoken", label: "Spoken today", bar: "bg-info" },
  { key: "approved", label: "Approved today", bar: "bg-ok" },
  { key: "rejected", label: "Rejected today", bar: "bg-bad" },
] as const;

/** Today's calls by outcome, beside yesterday's. */
export function CallStats({ today, yesterday }: { today: Stats; yesterday: Stats }) {
  return (
    <section aria-label="Today's calls" className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
      {CARDS.map((c) => (
        <Card key={c.key} className="flex-row items-stretch gap-3 p-4">
          <span aria-hidden className={`w-1 flex-none rounded-full ${c.bar}`} />
          <div>
            <div className="text-xs font-medium text-mute">{c.label}</div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium leading-8">{today[c.key]}</span>
              <span className="text-xs text-mute">{yesterday[c.key]} yesterday</span>
            </div>
          </div>
        </Card>
      ))}
    </section>
  );
}
