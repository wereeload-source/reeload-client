"use client";
import { Brand } from "@/components/shared/brand";
import { NoticeBell } from "@/components/shared/notice-bell";
import { UserMenu } from "@/components/shared/user-menu";
import type { Role } from "@/lib/types";
import { Breadcrumbs } from "./breadcrumbs";
import { JobSearch } from "./job-search";
import { SidebarMenuButton } from "./sidebar";

/** The bar over every console page: menu button (phones), where you are, search, notices and the account menu. */
export function TopHeader({ me, search }: { me: { full_name: string; email: string; role: Role }; search: boolean }) {
  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center gap-3 border-b border-line bg-surface-default px-8 py-2 print:hidden max-md:px-3">
      <SidebarMenuButton />
      <div className="md:hidden">
        <Brand small onLight />
      </div>
      <div className="min-w-0 max-md:hidden">
        <Breadcrumbs />
      </div>
      <div className="ml-auto flex min-w-0 items-center gap-2">
        {search && (
          <div className="hidden w-[360px] min-w-0 max-w-[34vw] sm:block">
            <JobSearch />
          </div>
        )}
        <NoticeBell />
        <UserMenu me={me} />
      </div>
    </header>
  );
}
