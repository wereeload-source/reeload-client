import { Check } from "lucide-react";

export type Step = { id: string; label: string; note?: string; state: "done" | "current" | "todo" };

/** A job's journey left to right. Scrolls sideways on narrow screens. */
export function Stepper({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol aria-label={label} className="m-0 flex list-none overflow-x-auto p-0">
      {steps.map((step, i) => (
        <li
          key={step.id}
          aria-current={step.state === "current" ? "step" : undefined}
          className="flex min-w-20 flex-1 flex-col items-center gap-1"
        >
          <div className="flex w-full items-center">
            <span aria-hidden className={`h-0.5 flex-1 ${i === 0 ? "" : step.state === "todo" ? "bg-line" : "bg-brand"}`} />
            <span
              aria-hidden
              className={`grid size-6 flex-none place-items-center rounded-full border-2 ${
                step.state === "done"
                  ? "border-brand bg-brand text-white"
                  : step.state === "current"
                    ? "border-brand bg-paper ring-4 ring-brand-200"
                    : "border-edge bg-paper"
              }`}
            >
              {step.state === "done" && <Check className="size-3.5" strokeWidth={3} />}
              {step.state === "current" && <span className="size-2 rounded-full bg-brand" />}
            </span>
            <span aria-hidden className={`h-0.5 flex-1 ${i === steps.length - 1 ? "" : step.state === "done" ? "bg-brand" : "bg-line"}`} />
          </div>
          <span className={`text-center text-xs font-medium ${step.state === "todo" ? "text-mute" : "text-ink"}`}>{step.label}</span>
          <span className="min-h-4 font-mono text-[11px] leading-4 text-mute">{step.note}</span>
          {step.state === "done" && <span className="sr-only">Done</span>}
        </li>
      ))}
    </ol>
  );
}
