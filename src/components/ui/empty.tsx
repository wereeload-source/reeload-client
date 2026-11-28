import type { LucideIcon } from "lucide-react";

/** A quiet centred message for a list with nothing in it. */
export function Empty({ children, icon: Icon }: { children: React.ReactNode; icon?: LucideIcon }) {
  return (
    <div className="grid place-items-center gap-2 px-4 py-8 text-center text-sm text-mute">
      {Icon && <Icon aria-hidden className="size-6 opacity-60" />}
      <div>{children}</div>
    </div>
  );
}
