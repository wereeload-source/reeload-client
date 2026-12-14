"use client";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import type { NavGroup, NavKey } from "@/lib/nav";
import type { Role } from "@/lib/types";
import { CrumbsProvider } from "./breadcrumbs";
import { Sidebar } from "./sidebar";
import { SidebarProvider } from "./sidebar-context";
import { TopHeader } from "./top-header";

/** The office console frame: sidebar on the left, header and page on the right. */
export function AppShell({
  me,
  groups,
  search,
  badges,
  children,
}: {
  me: { full_name: string; email: string; role: Role };
  groups: NavGroup[];
  /** Show the job search in the header. */
  search: boolean;
  badges?: Partial<Record<NavKey, number>>;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <CrumbsProvider>
        <div className="flex min-h-dvh bg-bg">
          <Sidebar me={me} groups={groups} badges={badges} />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopHeader me={me} search={search} />
            <main
              id="main"
              className="mx-auto flex w-full max-w-[1440px] min-w-0 flex-1 flex-col gap-5 px-8 pb-10 pt-7 max-md:px-4 max-md:pt-5"
            >
              {/* Pages read their query string (useSearchParams), which a static export needs inside Suspense. */}
              <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
            </main>
          </div>
        </div>
      </CrumbsProvider>
    </SidebarProvider>
  );
}
