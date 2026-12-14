"use client";
import { Tooltip } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cleanPath } from "@/lib/links";
import { NAV, type NavGroup, type NavKey } from "@/lib/nav";
import { NAV_ICON } from "./nav-icons";

export const isActive = (rawPath: string, href: string) => {
  const path = cleanPath(rawPath);
  return path === href || path.startsWith(href + "/");
};

/** One menu link: icon, label, optional count. In the collapsed rail only the icon shows, with a tooltip. */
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
      className={`relative flex h-10 items-center gap-2.5 rounded-md text-sm font-medium no-underline outline-none transition-colors focus-visible:ring-2 focus-visible:ring-focus ${
        collapsed ? "justify-center px-0" : "px-2.5"
      } ${active ? "bg-brand-700 text-white" : "text-brand-200 hover:bg-white/10 hover:text-white"}`}
    >
      <Icon aria-hidden className="size-[18px] flex-none" strokeWidth={1.8} />
      <span className={collapsed ? "sr-only" : "flex-1 truncate"}>{label}</span>
      {!!badge && !collapsed && (
        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-bad px-1.5 text-[11px] font-semibold text-white">{badge}</span>
      )}
      {!!badge && collapsed && <span aria-hidden className="absolute right-2 top-2 size-2 rounded-full bg-bad" />}
    </Link>
  );

  if (!collapsed) return link;
  return (
    <Tooltip delay={200} closeDelay={0}>
      <Tooltip.Trigger className="block">{link}</Tooltip.Trigger>
      <Tooltip.Content placement="right" offset={10}>
        {label}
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
