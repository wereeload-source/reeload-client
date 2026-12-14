import { Check, History, type LucideIcon, UserPlus } from "lucide-react";
import { ActivityList, Panel } from "@/components/ui";
import { stamp } from "@/lib/format";
import type { ActivityItem } from "@/lib/types";

const ICON: Record<ActivityItem["kind"], LucideIcon> = { assignment: UserPlus, job: Check };

/** The job's history, newest first. */
export function ActivityCard({ items }: { items: ActivityItem[] }) {
  return (
    <Panel title="Activity" icon={History}>
      <ActivityList
        empty="Nothing has happened on this job yet."
        items={items.map((a) => ({
          id: a.id,
          icon: ICON[a.kind],
          title: a.title,
          meta: a.by ? `${stamp(a.at)} · ${a.by}` : stamp(a.at),
        }))}
      />
    </Panel>
  );
}
