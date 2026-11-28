"use client";
import { Button, Drawer } from "@heroui/react";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Brand } from "@/components/shared/brand";
import type { NavGroup, NavKey } from "@/lib/nav";
import { useSidebar } from "./sidebar-context";
import { SidebarNav } from "./sidebar-nav";

type Props = { groups: NavGroup[]; note: string; badges?: Partial<Record<NavKey, number>> };

/**
 * The console's left menu for every office role. Desktop: a sticky dark column that folds to an
 * icon rail (remembered in a cookie). Phones: the same menu in a drawer opened from the header.
 */
export function Sidebar({ groups, note, badges }: Props) {
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen } = useSidebar();
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <>
      <aside
        aria-label="Sidebar"
        className={`sticky top-0 hidden h-dvh flex-none flex-col gap-6 overflow-y-auto overflow-x-hidden bg-side py-5 text-sideink transition-[width] duration-200 print:hidden md:flex ${
          collapsed ? "w-[76px] px-3" : "w-[248px] px-4"
        }`}
      >
        <div className={`flex min-h-10 items-center ${collapsed ? "justify-center" : ""}`}>
          <Brand markOnly={collapsed} />
        </div>
        <SidebarNav groups={groups} collapsed={collapsed} badges={badges} />
        <div className="mt-auto flex flex-col gap-3">
          {!collapsed && <p className="m-0 px-3 text-xs leading-normal text-sidemute2">{note}</p>}
          <Button
            variant="ghost"
            onPress={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className={`min-h-10 text-sidemute hover:bg-side3 hover:text-white data-[focus-visible=true]:bg-side3 ${collapsed ? "w-full justify-center px-0" : "justify-start gap-3 px-3"}`}
          >
            <ToggleIcon aria-hidden className="size-[18px]" strokeWidth={1.8} />
            {!collapsed && <span className="text-sm font-medium">Collapse</span>}
          </Button>
        </div>
      </aside>

      <Drawer>
        <Drawer.Backdrop isOpen={mobileOpen} onOpenChange={setMobileOpen} className="md:hidden">
          <Drawer.Content placement="left">
            <Drawer.Dialog aria-label="Menu" className="h-full w-[280px] max-w-[85vw] gap-6 rounded-none bg-side px-4 py-5 text-sideink">
              <div className="flex items-center justify-between">
                <Brand />
                <Drawer.CloseTrigger className="text-sidemute hover:bg-side3 hover:text-white" />
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarNav groups={groups} badges={badges} onNavigate={() => setMobileOpen(false)} />
              </div>
              <p className="m-0 px-3 text-xs leading-normal text-sidemute2">{note}</p>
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
