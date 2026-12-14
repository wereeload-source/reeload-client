"use client";
import { Button } from "@heroui/react";
import { useUrlParams } from "@/hooks/shared/url-state/use-url-params";

/** The saved views above a list, as pills with counts. The chosen one lives in the URL. */
export function QuickViews({
  label,
  views,
  current,
  param = "view",
}: {
  label: string;
  views: { id: string; label: string; count?: number }[];
  current: string;
  param?: string;
}) {
  const { set } = useUrlParams();
  return (
    <fieldset aria-label={label} className="m-0 flex max-w-full gap-1 overflow-x-auto border-0 p-0">
      {views.map((view) => {
        const on = view.id === current;
        return (
          <Button
            key={view.id}
            variant="ghost"
            aria-pressed={on}
            onPress={() => set({ [param]: view.id === views[0].id ? "" : view.id })}
            className={`h-8 flex-none gap-2 rounded-md border px-3 text-[13px] font-medium ${
              on ? "border-line bg-paper text-ink shadow-sm" : "border-transparent text-mute2"
            }`}
          >
            {view.label}
            {view.count !== undefined && (
              <span
                className={`min-w-5 rounded-full px-1.5 font-mono text-[11px] leading-4 ${on ? "bg-brand text-white" : "bg-line text-mute2"}`}
              >
                {view.count}
              </span>
            )}
          </Button>
        );
      })}
    </fieldset>
  );
}
