"use client";
import { Brand } from "@/components/shared/brand";
import { NoticeBell } from "@/components/shared/notice-bell";
import { UserMenu } from "@/components/shared/user-menu";
import type { Role } from "@/lib/types";
import { JobSearch } from "./job-search";
import { SidebarMenuButton } from "./sidebar";

/** The white bar over every console page: menu button (phones), job search, notices and the account menu. */
export function TopHeader({ me, search }: { me: { full_name: string; email: string; role: Role }; search: boolean }) {
  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center gap-2 border-b border-line bg-paper/95 px-8 py-2 backdrop-blur print:hidden max-md:px-3">
      <SidebarMenuButton />
      <div className="md:hidden">
        <Brand small onLight />
      </div>
      {search && (
        <div className="hidden min-w-0 flex-1 sm:block md:max-w-sm">
          <JobSearch />
        </div>
      )}
      <div className="ml-auto flex items-center gap-1">
        <NoticeBell />
        <UserMenu me={me} />
      </div>
    </header>
  );
}
