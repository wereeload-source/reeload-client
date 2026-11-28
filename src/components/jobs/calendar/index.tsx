"use client";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Empty, Note, Panel } from "@/components/ui";
import { useCalendarJobs } from "@/hooks/jobs/calendar/use-calendar-jobs";
import { istDate, longDay } from "@/lib/format";
import { CALENDAR_DAYS, groupByDay, shiftDay } from "@/lib/jobs/calendar";
import { dateParam } from "@/lib/url-state";
import { CalendarDay } from "./day";

/** Two weeks of shoots at a time; Earlier / Today / Later move the window. */
export function CalendarScreen() {
  const from = dateParam(useSearchParams().get("from"), istDate());
  const jobs = useCalendarJobs({
    from: `${from}T00:00:00+05:30`,
    to: `${shiftDay(from, CALENDAR_DAYS)}T00:00:00+05:30`,
    limit: 500,
  });

  return (
    <>
      <PageBar title="Calendar">
        <LinkButton href={`/calendar?from=${shiftDay(from, -CALENDAR_DAYS)}`} variant="outline" size="sm">
          <ChevronLeft aria-hidden className="size-4" /> Earlier
        </LinkButton>
        <LinkButton href="/calendar" variant="outline" size="sm">
          Today
        </LinkButton>
        <LinkButton href={`/calendar?from=${shiftDay(from, CALENDAR_DAYS)}`} variant="outline" size="sm">
          Later <ChevronRight aria-hidden className="size-4" />
        </LinkButton>
      </PageBar>
      <Note>
        {longDay(`${from}T12:00:00+05:30`)} to {longDay(`${shiftDay(from, CALENDAR_DAYS - 1)}T12:00:00+05:30`)}
      </Note>
      <Loaded query={jobs}>
        {({ items }) => {
          const byDay = groupByDay(items);
          return byDay.size ? (
            [...byDay].map(([date, list]) => <CalendarDay key={date} date={date} jobs={list} />)
          ) : (
            <Panel>
              <Empty icon={CalendarDays}>Nothing booked in these two weeks.</Empty>
            </Panel>
          );
        }}
      </Loaded>
    </>
  );
}
