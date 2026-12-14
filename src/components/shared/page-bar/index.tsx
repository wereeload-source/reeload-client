import { ArrowLeft } from "lucide-react";
import Link from "next/link";

/**
 * A page's heading: the title with its badge, one grey line about it, and the actions on the right.
 * `back` puts a way back to the list above the title.
 */
export function PageBar({
  title,
  badge,
  eyebrow,
  subtitle,
  note,
  back,
  children,
}: {
  title: string;
  badge?: React.ReactNode;
  eyebrow?: React.ReactNode;
  subtitle?: React.ReactNode;
  note?: React.ReactNode;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-2">
      {back && (
        <Link href={back.href} className="flex w-fit items-center gap-1.5 text-[13px] font-medium text-mute2 no-underline hover:text-ink">
          <ArrowLeft aria-hidden className="size-3.5" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          {eyebrow && <div className="mb-1 text-xs text-mute">{eyebrow}</div>}
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="m-0 text-xl font-semibold leading-7 tracking-tight">{title}</h1>
            {badge}
          </div>
          {subtitle && <p className="m-0 mt-0.5 text-[13px] leading-5 text-mute">{subtitle}</p>}
        </div>
        {(children || note) && (
          <div className="flex flex-wrap items-center gap-2">
            {note && <div className="max-w-md text-[13px] text-mute">{note}</div>}
            {children}
          </div>
        )}
      </div>
    </header>
  );
}

export function Pane({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-5">{children}</div>;
}
