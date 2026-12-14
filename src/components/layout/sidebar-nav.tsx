"use client";
import { Focusable, Tooltip } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cleanPath } from "@/lib/links";
import { NAV, type NavGroup, type NavKey } from "@/lib/nav";
import { NAV_ICON } from "./nav-icons";

export const isActive = (rawPath: string, href: string) => {
  const path = cleanPath(rawPath);
  return path === href || path.startsWith(href + "/");
};

/**
 * One menu link: icon, label, optional count. In the collapsed rail it is a square: the icon grows
 * under the pointer, the count sits on its corner and a tooltip names it.
 */
function NavItem({
  k,
  active,
  collapsed,
  badge,
  onNavigate,
}: {
  k: NavKey;
  active: boolean;
  collapsed: boolean;
  badge?: number;
  onNavigate?: () => void;
}) {
  const { label, href } = NAV[k];
  const Icon = NAV_ICON[k];
  const link = (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`group relative flex h-10 items-center rounded-md text-sm font-medium no-underline outline-none transition-[background-color,color,scale] duration-200 focus-visible:ring-2 focus-visible:ring-focus motion-reduce:transition-none ${
        collapsed ? "mx-auto w-12 justify-center motion-safe:active:scale-95" : "gap-2.5 px-2.5"
      } ${active ? "bg-brand-700 text-white" : "text-brand-200 hover:bg-white/10 hover:text-white"}`}
    >
      <Icon
        aria-hidden
        className={`size-[18px] flex-none ${
          collapsed
            ? "transition-transform duration-200 ease-out motion-safe:group-hover:scale-125 motion-safe:group-focus-visible:scale-125"
            : ""
        }`}
        strokeWidth={1.8}
      />
      <span className={collapsed ? "sr-only" : "flex-1 truncate fade-in duration-300 motion-safe:animate-in"}>{label}</span>
      {!!badge && (
        <span
          className={`grid place-items-center rounded-full bg-bad font-semibold text-white ${
            collapsed
              ? "absolute -top-1 right-0 h-[18px] min-w-[18px] px-1 text-[10px] ring-2 ring-brand zoom-in duration-300 motion-safe:animate-in"
              : "h-5 min-w-5 px-1.5 text-[11px]"
          }`}
        >
          {badge}
        </span>
      )}
    </Link>
  );

  if (!collapsed) return link;
  return (
    <Tooltip delay={100} closeDelay={0}>
      {/* The link itself is the trigger, so it stays one stop for the keyboard. */}
      <Focusable>{link}</Focusable>
      <Tooltip.Content placement="right" offset={12} showArrow>
        <Tooltip.Arrow />
        <span className="flex items-center gap-2 whitespace-nowrap">
          {label}
          {!!badge && <span className="rounded-full bg-white/20 px-1.5 text-[11px]">{badge}</span>}
        </span>
      </Tooltip.Content>
    </Tooltip>
  );
}

/** The menu links, shared by the desktop sidebar and the phone drawer. */
export function SidebarNav({
  groups,
  collapsed = false,
  badges = {},
  onNavigate,
}: {
  groups: NavGroup[];
  collapsed?: boolean;
  badges?: Partial<Record<NavKey, number>>;
  onNavigate?: () => void;
}) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="flex flex-col gap-3">
      {groups.map((g, i) => (
        <div key={g.label} className="flex flex-col gap-1">
          {collapsed ? (
            i > 0 && <hr aria-hidden className="mx-3 mb-1 border-white/15" />
          ) : (
            <h2 className="m-0 px-2.5 pb-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.08em] text-brand-300">{g.label}</h2>
          )}
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0" aria-label={collapsed ? g.label : undefined}>
            {g.items.map((k) => (
              <li key={k}>
                <NavItem k={k} active={isActive(path, NAV[k].href)} collapsed={collapsed} badge={badges[k]} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
