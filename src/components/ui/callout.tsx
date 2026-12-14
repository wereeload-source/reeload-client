import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from "lucide-react";
import { TONE, type Tone } from "./tone";

const ICON: Partial<Record<Tone, LucideIcon>> = { ok: CircleCheck, bad: CircleAlert, crit: CircleAlert, warn: TriangleAlert };

/** A short tinted note inside a card or a dialog. */
export function Callout({ tone = "info", children, className = "" }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  const Icon = ICON[tone] ?? Info;
  return (
    <div className={`flex gap-2.5 rounded-lg border px-3 py-2.5 text-[13px] leading-5 ${TONE[tone]} ${className}`}>
      <Icon aria-hidden className="mt-0.5 size-4 flex-none" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
