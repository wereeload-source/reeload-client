import { ChevronLeft } from "lucide-react";
import { LinkButton } from "@/components/shared/link-button";
import { NoticeBell } from "@/components/shared/notice-bell";
import { UserMenu } from "@/components/shared/user-menu";
import type { Role } from "@/lib/types";

/**
 * The dark header from the reelmaker mockup: title, a grey line under it, an optional back button,
 * and the three check-in step dots on a shoot.
 */
export function MHeader({
  title,
  subtitle,
  back,
  step,
  me,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  step?: 1 | 2 | 3;
  /** Shows the bell and the avatar menu (on the home screen). */
  me?: { full_name: string; email: string; role: Role };
}) {
  return (
    <header className="sticky top-0 z-20 flex min-h-16 flex-none items-center gap-3 bg-brand px-4 pb-3.5 pt-[max(env(safe-area-inset-top),14px)] text-white">
      {back && (
        <LinkButton href={back} variant="ghost" className="size-11 min-w-11 rounded-[10px] bg-brand-700 p-0 text-white" aria-label="Back">
          <ChevronLeft aria-hidden className="size-5" />
        </LinkButton>
      )}
      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-[19px] font-bold leading-tight">{title}</div>
        {subtitle && <div className="mt-0.5 truncate text-xs text-brand-300">{subtitle}</div>}
      </div>
      {step && (
        <div role="img" aria-label={`Step ${step} of 3`} className="flex gap-1.5">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`h-1.5 w-[22px] rounded-sm ${n < step ? "bg-ok" : n === step ? "bg-brand-300" : "bg-brand-700"}`} />
          ))}
        </div>
      )}
      {me && (
        <div className="flex items-center">
          <NoticeBell dark />
          <UserMenu me={me} dark />
        </div>
      )}
    </header>
  );
}

/** Scrolling content area between the header and the bottom action. */
export function MMain({ children }: { children: React.ReactNode }) {
  return <main className="flex flex-1 flex-col gap-3.5 p-4">{children}</main>;
}

/** The white bar pinned to the bottom with the screen's one main action. */
export function MFooter({ children }: { children: React.ReactNode }) {
  return (
    <footer className="sticky bottom-0 z-20 flex-none border-t border-line bg-paper px-4 pb-[max(env(safe-area-inset-bottom),16px)] pt-3">
      {children}
    </footer>
  );
}
