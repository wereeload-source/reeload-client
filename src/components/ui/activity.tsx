import type { LucideIcon } from "lucide-react";

export type ActivityEntry = { id: string | number; icon: LucideIcon; title: string; meta: string };

/** What happened, newest first: an icon, a sentence, then when and by whom. */
export function ActivityList({ items, empty }: { items: ActivityEntry[]; empty: string }) {
  if (!items.length) return <p className="m-0 text-[13px] text-mute">{empty}</p>;
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {items.map((item) => (
        <li key={item.id} className="flex gap-3">
          <span aria-hidden className="grid size-7 flex-none place-items-center rounded-full bg-sub text-mute2">
            <item.icon className="size-3.5" />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] leading-5 text-ink">{item.title}</span>
            <span className="block text-xs text-mute">{item.meta}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
