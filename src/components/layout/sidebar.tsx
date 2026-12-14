"use client";
import { Button, Drawer, Tooltip } from "@heroui/react";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Brand } from "@/components/shared/brand";
import type { NavGroup, NavKey } from "@/lib/nav";
import { useSidebar } from "./sidebar-context";
import { SidebarNav } from "./sidebar-nav";

type Props = {
  groups: NavGroup[];
  badges?: Partial<Record<NavKey, number>>;
};

/** Folds and unfolds the sidebar. It stays on the top row either way. */
function CollapseToggle({ collapsed, onPress }: { collapsed: boolean; onPress: () => void }) {
  const label = collapsed ? "Expand sidebar" : "Collapse sidebar";
  const Icon = collapsed ? PanelLeftOpen : PanelLeftClose;
  return (
    <Tooltip delay={100} closeDelay={0}>
      <Button
        isIconOnly
        variant="ghost"
        onPress={onPress}
        aria-label={label}
        aria-expanded={!collapsed}
        className="size-9 min-w-9 text-brand-300 hover:bg-white/10 hover:text-white"
      >
        <Icon aria-hidden className="size-[18px]" strokeWidth={1.8} />
      </Button>
      <Tooltip.Content placement={collapsed ? "right" : "bottom"} offset={10} showArrow>
        <Tooltip.Arrow />
        {label}
      </Tooltip.Content>
    </Tooltip>
  );
}

/**
 * The console's left menu for every office role. Desktop: a sticky navy column that folds to an
 * icon rail (remembered on the device). Phones: the same menu in a drawer opened from the header.
 */
export function Sidebar({ groups, badges }: Props) {
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  return (
    <>
      <aside
        aria-label="Sidebar"
        className={`sticky top-0 hidden h-dvh flex-none flex-col gap-5 overflow-y-auto overflow-x-hidden bg-brand px-3 pb-4 pt-5 text-white transition-[width] duration-300 ease-out motion-reduce:transition-none print:hidden md:flex ${
          collapsed ? "w-[72px]" : "w-[264px]"
        }`}
      >
        <div className={`flex min-h-9 items-center ${collapsed ? "justify-center" : "justify-between pl-2.5"}`}>
          {!collapsed && (
            <div className="fade-in duration-300 motion-safe:animate-in">
              <Brand />
            </div>
          )}
          <CollapseToggle collapsed={collapsed} onPress={toggleCollapsed} />
        </div>
        <SidebarNav groups={groups} collapsed={collapsed} badges={badges} />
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
