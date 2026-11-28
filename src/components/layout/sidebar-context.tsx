"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

/** Remembers a folded sidebar on this device. */
const STORAGE_KEY = "reeload.sidebar.collapsed";

type SidebarState = {
  /** Desktop: icons-only rail. */
  collapsed: boolean;
  toggleCollapsed: () => void;
  /** Phones and small tablets: the menu drawer. */
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
};

const SidebarContext = createContext<SidebarState | null>(null);

const stored = () => {
  try {
    return typeof window !== "undefined" && window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

/**
 * Shares the sidebar's open / collapsed state between the sidebar and the header's menu button.
 * The console only renders after the signed-in user has loaded in the browser, so reading
 * localStorage on first render cannot mismatch the static HTML.
 */
export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(stored);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((c) => {
      const next = !c;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Private mode: the choice just isn't remembered.
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ collapsed, toggleCollapsed, mobileOpen, setMobileOpen }), [collapsed, toggleCollapsed, mobileOpen]);
  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar(): SidebarState {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>");
  return ctx;
}
