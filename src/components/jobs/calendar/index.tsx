"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Legend } from "@/components/ui";
import { useCalendarBoard } from "@/hooks/jobs/calendar/use-calendar-board";
import { fullDate, istDate, monthName } from "@/lib/format";
import { CALENDAR_LEGEND, monthDays, onDay, shiftDay, shiftMonth } from "@/lib/jobs/calendar";
import { choiceParam, dateParam } from "@/lib/url-state";
import { DayTimeline } from "./day";
import { MonthGrid } from "./month";

const VIEWS = ["month", "day"] as const;

/** Every reelmaker's shoots and leave, by month or by day. The view and date live in the address. */
export function CalendarScreen() {
  const sp = useSearchParams();
  const today = istDate();
  const view = choiceParam(sp.get("view"), VIEWS, "month");
  const date = dateParam(sp.get("date"), today);
  const month = date.slice(0, 7);
  const days = view === "month" ? monthDays(month) : [date];
  const board = useCalendarBoard(days[0], days[days.length - 1]);
  const href = (v: string, d: string) => `/calendar?view=${v}&date=${d}`;
  const step = (by: number) => (view === "month" ? `${shiftMonth(month, by)}-01` : shiftDay(date, by));
  useCrumb(view === "month" ? "Month" : "Day");

  const data = board.data;
  const summary = data && [
    `${data.jobs.length} ${data.jobs.length === 1 ? "shoot" : "shoots"}`,
    `${data.jobs.filter((j) => !j.reelmakers.length).length} unassigned`,
    `${data.leave.filter((l) => onDay(l, date)).length} on leave`,
  ];

  return (
    <>
      <PageBar
        title={view === "month" ? monthName(month) : fullDate(`${date}T12:00:00+05:30`)}
        subtitle={view === "month" ? "Every reelmaker’s shoots · no prices" : (summary?.join(" · ") ?? "Loading the day")}
      >
        <nav aria-label="Calendar view" className="flex gap-1">
          {VIEWS.map((v) => (
            <LinkButton
              key={v}
              href={href(v, date)}
              size="sm"
              variant={v === view ? "outline" : "ghost"}
              className={v === view ? "shadow-sm" : "text-mute2"}
            >
              {v === "month" ? "Month" : "Day"}
            </LinkButton>
          ))}
        </nav>
        <LinkButton href={href(view, step(-1))} variant="outline" size="sm" aria-label={`Previous ${view}`}>
          <ChevronLeft aria-hidden className="size-4" />
        </LinkButton>
        <LinkButton href={href(view, today)} variant="outline" size="sm">
          Today
        </LinkButton>
        <LinkButton href={href(view, step(1))} variant="outline" size="sm" aria-label={`Next ${view}`}>
          <ChevronRight aria-hidden className="size-4" />
        </LinkButton>
      </PageBar>
      <Legend items={CALENDAR_LEGEND} />
      <Loaded query={board}>
        {(b) => (view === "month" ? <MonthGrid board={b} month={month} today={today} /> : <DayTimeline board={b} date={date} />)}
      </Loaded>
    </>
  );
}
