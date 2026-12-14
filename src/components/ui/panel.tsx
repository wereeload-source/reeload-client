import { Card } from "@heroui/react";
import type { LucideIcon } from "lucide-react";

/** A card section: a title, an optional note or link on the right, then the content. */
export function Panel({
  title,
  icon: Icon,
  aside,
  children,
  className = "",
}: {
  title?: React.ReactNode;
  icon?: LucideIcon;
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`min-w-0 gap-3 p-5 ${className}`}>
      {title && (
        <Card.Header className="flex-row items-center justify-between gap-3">
          <Card.Title className="flex items-center gap-2 text-base font-semibold leading-6">
            {Icon && <Icon aria-hidden className="size-[18px] text-mute" />}
            {title}
          </Card.Title>
          {aside && <div className="text-xs text-mute">{aside}</div>}
        </Card.Header>
      )}
      <Card.Content className="min-w-0 gap-3">{children}</Card.Content>
    </Card>
  );
}

/** The card for a page's main record (a job, a ledger): a larger heading with a code or chip on the right. */
export function DetailCard({
  title,
  aside,
  children,
  size = "lg",
}: {
  title: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <Card className="gap-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={`m-0 font-semibold ${size === "lg" ? "text-xl" : "text-base"}`}>{title}</h2>
        {aside}
      </div>
      {children}
    </Card>
  );
}
