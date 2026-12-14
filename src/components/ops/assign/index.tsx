"use client";
import { CalendarCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/shared/empty-state";
import { FilterSelect } from "@/components/shared/filter-select";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { QuickViews } from "@/components/shared/quick-views";
import { SearchBox } from "@/components/shared/search-box";
import { useAssignQueue } from "@/hooks/ops/assign/use-assign-queue";
import { choiceParam, textParam } from "@/lib/url-state";
import { AwaitingReplyPanel } from "./awaiting-reply-panel";
import { QueueTable } from "./queue-table";

const VIEWS = [
  { id: "all", label: "All unassigned" },
  { id: "48h", label: "Within 48 hours" },
  { id: "week", label: "This week" },
] as const;

const DAYS = [
  { id: "any", label: "Any time" },
  { id: "14", label: "Next 14 days" },
  { id: "30", label: "Next 30 days" },
] as const;

/** Operations: confirmed shoots that need a reelmaker, and who has not replied yet. */
export function AssignScreen() {
  const sp = useSearchParams();
  const view = choiceParam(
    sp.get("view"),
    VIEWS.map((v) => v.id),
    "all",
  );
  const days = choiceParam(
    sp.get("days"),
    DAYS.map((d) => d.id),
    "any",
  );
  const q = textParam(sp.get("q"));
  const city = textParam(sp.get("city"));
  const queue = useAssignQueue({ view, q: q || undefined, city: city || undefined, days: days === "any" ? undefined : days });
  const counts = queue.data?.counts;
  const countList = counts && [counts.all, counts.within48h, counts.week];
  useCrumb(view === "all" ? null : VIEWS.find((v) => v.id === view)?.label);

  if (counts?.all === 0) {
    return (
      <>
        <PageBar title="Unassigned jobs" subtitle="No confirmed job is waiting for a reelmaker" />
        <EmptyState icon={CalendarCheck} title="Everything is assigned">
          New jobs appear here as soon as Sales confirms them.
        </EmptyState>
        {!!queue.data?.awaiting_reply.length && <AwaitingReplyPanel rows={queue.data.awaiting_reply} />}
      </>
    );
  }

  return (
    <>
      <PageBar
        title="Unassigned jobs"
        subtitle={
          counts
            ? `${counts.all} confirmed ${counts.all === 1 ? "job needs" : "jobs need"} a reelmaker · ${counts.within48h} ${counts.within48h === 1 ? "starts" : "start"} within 48 hours`
            : "Confirmed jobs that need a reelmaker"
        }
      />
      <QuickViews label="Unassigned views" current={view} views={VIEWS.map((v, i) => ({ ...v, count: countList?.[i] }))} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchBox placeholder="Search by job ID, client or area" value={q} />
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            label="City"
            param="city"
            value={city}
            options={[{ id: "all", label: "All" }, ...(queue.data?.cities ?? []).map((c) => ({ id: c, label: c }))]}
          />
          <FilterSelect label="Shoot date" param="days" value={days} options={[...DAYS]} />
        </div>
      </div>
      <Loaded query={queue}>
        {({ unassigned, awaiting_reply }) => (
          <>
            <QueueTable jobs={unassigned} filtered={view !== "all" || !!q || !!city || days !== "any"} />
            {awaiting_reply.length > 0 && <AwaitingReplyPanel rows={awaiting_reply} />}
          </>
        )}
      </Loaded>
    </>
  );
}
