import { CalendarDays, Check, Clock, History, IndianRupee, Link2, type LucideIcon, MapPin, Send, Upload, UserPlus, X } from "lucide-react";
import { ActivityList, Panel } from "@/components/ui";
import { stamp } from "@/lib/format";
import type { ActivityItem } from "@/lib/types";

const ICON: Record<ActivityItem["kind"], LucideIcon> = {
  assignment: UserPlus,
  declined: X,
  reschedule: CalendarDays,
  arrival: MapPin,
  code: Send,
  upload: Upload,
  link: Link2,
  money: IndianRupee,
  extra: Clock,
  job: Check,
};

/** The job's history, newest first. */
export function ActivityCard({ items }: { items: ActivityItem[] }) {
  return (
    <Panel title="Activity" icon={History}>
      <ActivityList
        empty="Nothing has happened on this job yet."
        items={items.map((a) => ({
          id: a.id,
          icon: ICON[a.kind] ?? Check,
          title: a.title,
          meta: `${stamp(a.at)} · ${a.by ?? "System"}`,
        }))}
      />
    </Panel>
  );
}
