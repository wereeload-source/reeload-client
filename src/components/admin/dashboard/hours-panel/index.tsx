"use client";
import { ProgressBar } from "@heroui/react";
import { Loaded } from "@/components/shared/loaded";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { colSize, Empty, Note, Panel } from "@/components/ui";
import { useHours } from "@/hooks/ops/team/use-hours";
import { istDate } from "@/lib/format";

const MONTH = new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", month: "long" });

/** The busiest reelmakers this month as bars (scaled to at least 50 hours). */
export function HoursPanel() {
  const hours = useHours({ month: istDate().slice(0, 7) });
  return (
    <Panel title={`Hours per reelmaker · ${MONTH}`} className={colSize("third")}>
      <Loaded query={hours} skeleton={<PanelSkeleton />}>
        {({ items }) => {
          const top = [...items].sort((a, b) => b.total_hours - a.total_hours).slice(0, 6);
          const max = Math.max(50, ...top.map((h) => h.total_hours));
          return top.length ? (
            top.map((h) => (
              <ProgressBar
                key={h.reelmaker_id}
                value={h.total_hours}
                maxValue={max}
                aria-label={`${h.full_name}: ${h.total_hours} hours`}
                size="sm"
                color="accent"
                className="gap-1.5"
              >
                <div className="flex w-full justify-between text-[13px]">
                  <span className="font-medium">
                    {h.full_name} <span className="text-mute">· {h.shoots} shoots</span>
                  </span>
                  <span className="font-mono">{h.total_hours} h</span>
                </div>
                <ProgressBar.Track>
                  <ProgressBar.Fill />
                </ProgressBar.Track>
              </ProgressBar>
            ))
          ) : (
            <Empty>No hours this month yet.</Empty>
          );
        }}
      </Loaded>
      <Note className="text-xs">Booked time plus extra time. Pay is worked out outside the app.</Note>
    </Panel>
  );
}
