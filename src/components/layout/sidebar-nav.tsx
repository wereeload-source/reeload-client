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
      className={`relative flex min-h-11 items-center gap-3 rounded-lg text-sm font-medium no-underline outline-none transition-colors focus-visible:ring-2 focus-visible:ring-focus ${
        collapsed ? "justify-center px-0" : "px-3"
      } ${active ? "bg-side2 text-white" : "text-sidemute hover:bg-side3 hover:text-white"}`}
    >
      {active && <span aria-hidden className="absolute inset-y-2 left-0 w-[3px] rounded-r bg-rec" />}
      <Icon aria-hidden className="size-[18px] flex-none" strokeWidth={1.8} />
      <span className={collapsed ? "sr-only" : "flex-1 truncate"}>{label}</span>
      {!!badge && !collapsed && <span className="font-mono text-xs text-[#f4b79f]">{badge}</span>}
      {!!badge && collapsed && <span aria-hidden className="absolute right-2 top-2 size-2 rounded-full bg-rec" />}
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

/** The grouped menu links, shared by the desktop sidebar and the phone drawer. */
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
    <nav aria-label="Main" className="flex flex-col gap-5">
      {groups.map((g, i) => (
        <div key={g.label} className="flex flex-col gap-0.5">
          {collapsed ? (
            i > 0 && <hr aria-hidden className="mx-3 mb-2 border-side2" />
          ) : (
            <h2 className="m-0 px-3 pb-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-sidemute2">{g.label}</h2>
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
