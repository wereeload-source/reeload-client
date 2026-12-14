import { cleanPath } from "@/lib/links";
import { NAV, type NavKey } from "@/lib/nav";

export type Crumbs = { section: string; page?: string };

const PAGES: Partial<Record<string, Crumbs>> = {
  "/assign": { section: "Operations", page: "Unassigned" },
  "/jobs": { section: "Jobs", page: "All jobs" },
  "/jobs/new": { section: "Jobs", page: "New job" },
  "/team": { section: "Reelmakers", page: "All" },
  "/availability": { section: "Availability", page: "Leave" },
  "/review": { section: "Files and review" },
  "/account": { section: "My account" },
};

/** The header's breadcrumb. `leaf` is what only the screen knows: a job code, a name, a tab. */
export function crumbsFor(rawPath: string, leaf?: string | null): Crumbs {
  const path = cleanPath(rawPath);
  const known = PAGES[path];
  if (known) return { section: known.section, page: leaf ?? known.page };
  const first = `/${path.split("/")[1] ?? ""}`;
  const key = (Object.keys(NAV) as NavKey[]).find((k) => NAV[k].href === first);
  return { section: key ? NAV[key].label : "Reeload", page: leaf ?? undefined };
}
