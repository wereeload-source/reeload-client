"use client";
import { Button, Drawer } from "@heroui/react";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Brand } from "@/components/shared/brand";
import { UserMenu } from "@/components/shared/user-menu";
import type { NavGroup, NavKey } from "@/lib/nav";
import type { Role } from "@/lib/types";
import { useSidebar } from "./sidebar-context";
import { SidebarNav } from "./sidebar-nav";

type Props = {
  me: { full_name: string; email: string; role: Role };
  groups: NavGroup[];
  badges?: Partial<Record<NavKey, number>>;
};

/**
 * The console's left menu for every office role. Desktop: a sticky navy column that folds to an
 * icon rail (remembered on the device). Phones: the same menu in a drawer opened from the header.
 */
export function Sidebar({ me, groups, badges }: Props) {
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen } = useSidebar();
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <>
      <aside
        aria-label="Sidebar"
        className={`sticky top-0 hidden h-dvh flex-none flex-col gap-5 overflow-y-auto overflow-x-hidden bg-brand px-3 pb-4 pt-5 text-white transition-[width] duration-200 print:hidden md:flex ${
          collapsed ? "w-[76px]" : "w-[264px]"
        }`}
      >
        <div className={`flex min-h-9 items-center ${collapsed ? "justify-center" : "justify-between pl-2.5"}`}>
          <Brand markOnly={collapsed} />
          {!collapsed && (
            <Button
              isIconOnly
              variant="ghost"
              onPress={toggleCollapsed}
              aria-label="Collapse sidebar"
              aria-expanded
              className="size-8 min-w-8 text-brand-300 hover:bg-white/10 hover:text-white"
            >
              <ToggleIcon aria-hidden className="size-4" strokeWidth={1.8} />
            </Button>
          )}
        </div>
        <SidebarNav groups={groups} collapsed={collapsed} badges={badges} />
        <div className="mt-auto flex flex-col gap-2">
          {collapsed && (
            <Button
              isIconOnly
              variant="ghost"
              onPress={toggleCollapsed}
              aria-label="Expand sidebar"
              aria-expanded={false}
              className="size-10 self-center text-brand-300 hover:bg-white/10 hover:text-white"
            >
              <ToggleIcon aria-hidden className="size-4" strokeWidth={1.8} />
            </Button>
          )}
          <UserMenu me={me} variant={collapsed ? "avatar" : "card"} dark />
        </div>
      </aside>

      <Drawer>
        <Drawer.Backdrop isOpen={mobileOpen} onOpenChange={setMobileOpen} className="md:hidden">
          <Drawer.Content placement="left">
            <Drawer.Dialog aria-label="Menu" className="h-full w-[280px] max-w-[85vw] gap-5 rounded-none bg-brand px-3 py-5 text-white">
              <div className="flex items-center justify-between pl-2.5">
                <Brand />
                <Drawer.CloseTrigger className="text-brand-300 hover:bg-white/10 hover:text-white" />
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarNav groups={groups} badges={badges} onNavigate={() => setMobileOpen(false)} />
              </div>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}

/** The header's menu button that opens the sidebar drawer on small screens. */
export function SidebarMenuButton() {
  const { setMobileOpen } = useSidebar();
  return (
    <Button isIconOnly variant="ghost" aria-label="Open menu" onPress={() => setMobileOpen(true)} className="size-11 text-ink md:hidden">
      <Menu aria-hidden className="size-5" strokeWidth={1.8} />
    </Button>
  );
}
