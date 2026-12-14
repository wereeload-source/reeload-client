import { Card } from "@heroui/react";

/** One numbered step of the job form. */
export function Section({ step, title, hint, children }: { step: number; title: string; hint: string; children: React.ReactNode }) {
  return (
    <Card className="gap-3.5 p-5">
      <div className="flex gap-3">
        <span aria-hidden className="grid size-6 flex-none place-items-center rounded-full bg-brand-tint text-xs font-semibold text-brand">
          {step}
        </span>
        <div>
          <h2 className="m-0 text-base font-semibold leading-6">{title}</h2>
          <p className="m-0 text-xs leading-4 text-mute">{hint}</p>
        </div>
      </div>
      {children}
    </Card>
  );
}
