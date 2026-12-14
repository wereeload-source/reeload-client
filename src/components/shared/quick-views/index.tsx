"use client";
import { Tabs } from "@heroui/react";
import { useUrlParams } from "@/hooks/shared/url-state/use-url-params";

/** The saved views above a list, as tabs with counts. The chosen one lives in the URL. */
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
    <Tabs
      selectedKey={current}
      onSelectionChange={(key) => set({ [param]: key === views[0].id ? "" : String(key) })}
      className="w-fit max-w-full overflow-x-auto"
    >
      <Tabs.ListContainer>
        <Tabs.List aria-label={label}>
          {views.map((view) => (
            <Tabs.Tab
              key={view.id}
              id={view.id}
              className="w-auto flex-none gap-2 whitespace-nowrap px-3 text-[13px] data-[selected=true]:text-ink"
            >
              {view.label}
              {view.count !== undefined && (
                <span
                  className={`min-w-5 rounded-full px-1.5 font-mono text-[11px] leading-4 ${view.id === current ? "bg-brand-tint text-brand" : "bg-line text-mute2"}`}
                >
                  {view.count}
                </span>
              )}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  );
}
