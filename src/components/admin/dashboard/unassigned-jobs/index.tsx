"use client";
import { Loaded } from "@/components/shared/loaded";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { colSize, Empty, Panel } from "@/components/ui";
import { useAssignQueue } from "@/hooks/ops/assign/use-assign-queue";
import { dayTime, startsIn } from "@/lib/format";

/** Jobs without a reelmaker; those starting inside 48 hours are tinted red. */
export function UnassignedJobs() {
  const queue = useAssignQueue();
  const flagged = queue.data?.flagged ?? 0;
  return (
    <Panel
      title="Unassigned jobs"
      aside={flagged ? <span className="text-xs text-bad">{flagged} inside 48 hours</span> : undefined}
      className={colSize("narrow")}
    >
      <Loaded query={queue} skeleton={<PanelSkeleton />}>
        {({ unassigned }) =>
          unassigned.length ? (
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {unassigned.slice(0, 6).map((j) => {
                const hot = (j.hours_to_start ?? Infinity) < 48;
                return (
                  <li
                    key={j.id}
                    className={`flex items-center justify-between gap-3 rounded-[10px] border p-3 ${hot ? "border-[#f5c9c5] bg-[#fdf1f0]" : "border-line bg-sub"}`}
                  >
                    <div>
                      <div className="text-sm font-semibold">{j.client_name}</div>
                      <div className="text-xs text-mute2">{dayTime(j.starts_at)}</div>
                    </div>
                    <span className={`font-mono text-xs font-medium whitespace-nowrap ${hot ? "text-bad" : "text-mute2"}`}>
                      {startsIn(j.hours_to_start)}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <Empty>Every job has a reelmaker.</Empty>
          )
        }
      </Loaded>
    </Panel>
  );
}
