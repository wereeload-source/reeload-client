import { Card } from "@heroui/react";
import type { LucideIcon } from "lucide-react";

/** A white card with a Space Grotesk title and an optional link or note on the right. */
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
    <Card className={`min-w-0 gap-3 px-[22px] py-5 ${className}`}>
      {title && (
        <Card.Header className="flex-row items-baseline justify-between gap-3">
          <Card.Title className="flex items-center gap-2 font-display text-lg font-semibold leading-tight">
            {Icon && <Icon aria-hidden className="size-[18px] text-mute" />}
            {title}
          </Card.Title>
          {aside && <div className="text-[13px] font-semibold text-mute">{aside}</div>}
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
    <Card className={`gap-4 ${size === "lg" ? "px-6 py-[22px]" : "p-[22px]"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={`m-0 font-semibold ${size === "lg" ? "text-[22px]" : "text-lg"}`}>{title}</h2>
        {aside}
      </div>
      {children}
    </Card>
  );
}
