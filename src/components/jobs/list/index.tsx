"use client";
import { CalendarCheck, Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/shared/empty-state";
import { FilterSelect } from "@/components/shared/filter-select";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Pager } from "@/components/shared/pager";
import { QuickViews } from "@/components/shared/quick-views";
import { SearchBox } from "@/components/shared/search-box";
import { useJobCounts } from "@/hooks/jobs/counts/use-job-counts";
import { useJobs } from "@/hooks/jobs/list/use-jobs";
import { useReelmakers } from "@/hooks/ops/assign/use-reelmakers";
import { statusLabel } from "@/lib/format";
import {
  DATE_RANGE_IDS,
  DATE_RANGES,
  JOB_FILTERS,
  JOB_VIEW_IDS,
  JOB_VIEWS,
  rangeBounds,
  SALES_VIEW_IDS,
  SALES_VIEWS,
  SORT_IDS,
  SORTS,
  salesView,
} from "@/lib/jobs/filters";
import { PAGE_SIZES } from "@/lib/pages";
import type { JobCounts } from "@/lib/types";
import { choiceParam, textParam } from "@/lib/url-state";
import { JobsTable } from "./table";

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;

/** All jobs. The tabs, search, filters and page live in the address; the API does the filtering. */
export function JobsScreen() {
  const me = useMe();
  const sales = me.role === "sales";
  const money = sales || me.role === "admin";
  const sp = useSearchParams();
  const salesTab = choiceParam(sp.get("view"), SALES_VIEW_IDS, "all");
  const opsTab = choiceParam(sp.get("view"), JOB_VIEW_IDS, "all");
  const status = choiceParam(sp.get("s"), JOB_FILTERS, "all");
  const range = choiceParam(sp.get("date"), DATE_RANGE_IDS, "any");
  const sort = choiceParam(sp.get("sort"), SORT_IDS, "shoot_desc");
  const size = Number(choiceParam(sp.get("rows"), PAGE_SIZES, "10"));
  const page = Math.max(1, Math.floor(Number(sp.get("page")) || 1));
  const q = textParam(sp.get("q"));
  const city = textParam(sp.get("city"));
  const reelmaker = textParam(sp.get("reelmaker"));
  const tab = sales ? salesView(salesTab) : { view: opsTab, status: undefined };

  const counts = useJobCounts().data;
  const reelmakers = useReelmakers().data ?? [];
  const jobs = useJobs({
    limit: size,
    offset: (page - 1) * size,
    sort,
    view: tab.view,
    status: tab.status ?? (status === "all" ? undefined : status),
    reelmaker_id: reelmaker || undefined,
    city: city || undefined,
    q: q || undefined,
    ...rangeBounds(range),
  });
  const views = sales ? SALES_VIEWS : JOB_VIEWS;
  const current = sales ? salesTab : opsTab;
  useCrumb(current === "all" ? null : views.find((v) => v.id === current)?.label);
  const none = counts?.all === 0;
  const create = money && (
    <LinkButton href="/jobs/new">
      <Plus aria-hidden className="size-4" /> Create job
    </LinkButton>
  );

  return (
    <>
      <PageBar title="Jobs" subtitle={none ? "No jobs yet" : counts ? subtitle(counts, sales) : "Every job and where it stands"}>
        {create}
      </PageBar>
      <QuickViews label="Job views" current={current} views={views.map((v) => ({ ...v, count: counts?.[v.id] }))} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchBox placeholder={sales ? "Search by job ID, client or phone" : "Search by job ID, client or reelmaker"} value={q} />
        <div className="flex flex-wrap items-center gap-2">
          {!tab.status && (
            <FilterSelect
              label="Status"
              param="s"
              value={status}
              options={JOB_FILTERS.map((f) => ({ id: f, label: f === "all" ? "All" : statusLabel(f) }))}
            />
          )}
          {!sales && (
            <FilterSelect
              label="Reelmaker"
              param="reelmaker"
              value={reelmaker}
              options={[{ id: "all", label: "All" }, ...reelmakers.map((r) => ({ id: r.id, label: r.full_name }))]}
            />
          )}
          <FilterSelect
            label="City"
            param="city"
            value={city}
            options={[{ id: "all", label: "All" }, ...(counts?.cities ?? []).map((c) => ({ id: c, label: c }))]}
          />
          <FilterSelect label="Shoot date" param="date" value={range} options={[...DATE_RANGES]} />
          <FilterSelect label="Sort" param="sort" value={sort} options={[...SORTS]} />
        </div>
      </div>
      {none ? (
        <EmptyState icon={CalendarCheck} title="No jobs yet" action={create}>
          {money ? "Jobs you create from approved conversations appear here." : "Jobs appear here as soon as Sales creates them."}
        </EmptyState>
      ) : (
        <Loaded query={jobs}>
          {({ items, total }) => (
            <div className="flex flex-col gap-3">
              <JobsTable jobs={items} role={me.role} />
              <Pager page={page} size={size} total={total} noun="jobs" />
            </div>
          )}
        </Loaded>
      )}
    </>
  );
}

function subtitle(counts: JobCounts, sales: boolean): string {
  const second = sales ? `${plural(counts.draft, "draft")} to confirm` : `${counts.overdue_uploads} with overdue uploads`;
  return `${plural(counts.all, "job")} · ${second}`;
}
