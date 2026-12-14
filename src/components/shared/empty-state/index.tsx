import { Card } from "@heroui/react";
import type { LucideIcon } from "lucide-react";

/** The whole-page card for a list that has nothing in it yet. */
export function EmptyState({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <Card className="items-center gap-3 px-4 py-14 text-center">
      <span aria-hidden className="grid size-11 place-items-center rounded-full bg-infos text-brand">
        <Icon className="size-5" />
      </span>
      <h2 className="m-0 text-base font-semibold">{title}</h2>
      <p className="m-0 max-w-64 text-[13px] leading-5 text-mute">{children}</p>
      {action}
    </Card>
  );
}
