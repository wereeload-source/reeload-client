import type { Role } from "@/lib/types";

export type NavKey = "dashboard" | "jobs" | "assign" | "calendar" | "review" | "payments" | "contacts" | "team" | "users" | "settings";

/** Console pages, named as in the approved mockups. */
export const NAV: Record<NavKey, { label: string; href: string }> = {
  dashboard: { label: "Dashboard", href: "/dashboard" },
  jobs: { label: "Clients", href: "/jobs" },
  calendar: { label: "Calendar", href: "/calendar" },
  assign: { label: "Unassigned", href: "/assign" },
  review: { label: "Review files", href: "/review" },
  team: { label: "Reelmakers and leave", href: "/team" },
  payments: { label: "Payments", href: "/payments" },
  contacts: { label: "Contact log", href: "/contacts" },
  users: { label: "Users", href: "/users" },
  settings: { label: "Settings", href: "/settings" },
};

/**
 * Which console pages each office role sees, in menu order; the first is the role's home page.
 * This only shapes the menu: the API decides what each role may actually read or change.
 */
export const ROLE_NAV: Record<Exclude<Role, "reelmaker">, NavKey[]> = {
  admin: ["dashboard", "jobs", "calendar", "assign", "payments", "review", "team", "contacts", "users", "settings"],
  sales: ["jobs", "contacts", "calendar", "payments"],
  ops: ["assign", "calendar", "review", "team", "jobs"],
  accounts: ["payments"],
};

export const menuFor = (role: Exclude<Role, "reelmaker">): NavKey[] => ROLE_NAV[role];

/** Sidebar sections, in display order. Each role sees only the pages it has, and only sections with something in them. */
export type NavGroup = { label: string; items: NavKey[] };

export const NAV_GROUPS: NavGroup[] = [
  { label: "Overview", items: ["dashboard"] },
  { label: "Work", items: ["jobs", "assign", "calendar", "review"] },
  { label: "People", items: ["team", "contacts"] },
  { label: "Money", items: ["payments"] },
  { label: "Admin", items: ["users", "settings"] },
];

export function groupedMenuFor(role: Exclude<Role, "reelmaker">): NavGroup[] {
  const mine = new Set(ROLE_NAV[role]);
  return NAV_GROUPS.map((g) => ({ label: g.label, items: g.items.filter((k) => mine.has(k)) })).filter((g) => g.items.length > 0);
}

/** The one-line reminder at the foot of each role's sidebar. */
export const ROLE_NOTE: Record<Exclude<Role, "reelmaker">, string> = {
  admin: "Full access · all prices. Every change is written to the audit log.",
  sales: "Price changes need admin approval.",
  ops: "Prices are hidden for Operations.",
  accounts: "Payments, receipts and the ledger export.",
};

export const homeFor = (role: Role): string => (role === "reelmaker" ? "/m" : NAV[ROLE_NAV[role][0]].href);

/** True when `role` may open the console page at `key`. */
export const canOpen = (role: Role, key: NavKey): boolean => role !== "reelmaker" && ROLE_NAV[role].includes(key);

/**
 * Whether `role` may open the console page at `path` (checked by the console's SessionGate before the
 * page shows). "My account" is open to every office role.
 */
export function mayOpenPath(role: Role, rawPath: string): boolean {
  if (role === "reelmaker") return false;
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const first = path.split("/")[1] ?? "";
  if (first === "account" || first === "") return true;
  if (path === "/jobs/new" || path.startsWith("/jobs/new/")) return role === "admin" || role === "sales";
  const key = (Object.keys(NAV) as NavKey[]).find((k) => NAV[k].href === `/${first}`);
  return key ? canOpen(role, key) : true;
}
