import Link from "next/link";
import { TONE } from "@/components/ui";
import { fullDate } from "@/lib/format";
import { hourLabel, monthDays, onDay, shootTone } from "@/lib/jobs/calendar";
import { jobHref } from "@/lib/links";
import type { CalendarBoard } from "@/lib/types";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SHOWN = 4;

const chip = "block truncate rounded border px-1.5 text-[11px] leading-[18px]";

/** A month of shoots and leave, Monday to Sunday. A day's number opens that day. */
export function MonthGrid({ board, month, today }: { board: CalendarBoard; month: string; today: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-surface-default">
      <div className="min-w-[760px]">
        <div aria-hidden className="grid grid-cols-7 border-b border-line bg-sub">
          {WEEKDAYS.map((d) => (
            <div key={d} className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-mute2">
              {d}
            </div>
          ))}
        </div>
        <ol aria-label="Days" className="m-0 grid list-none grid-cols-7 gap-px bg-line p-0">
          {monthDays(month).map((date) => {
            const jobs = board.jobs.filter((j) => j.starts_at && dayOf(j.starts_at) === date);
            const away = board.leave.filter((l) => onDay(l, date));
            const items = [
              ...jobs.map((j) => (
                <Link key={j.id} href={jobHref(j.id)} className={`${chip} no-underline ${TONE[shootTone(j)]} border-transparent`}>
                  {hourLabel(j.starts_at)} {j.client_name}
                </Link>
              )),
              ...away.map((l) => (
                <span key={`${l.reelmaker_id}-${l.starts_at}`} className={`${chip} border-transparent ${TONE.neutral}`}>
                  {l.full_name.split(" ")[0]} · leave
                </span>
              )),
            ];
            const outside = !date.startsWith(month);
            const isToday = date === today;
            return (
              <li
                key={date}
                className={`flex min-h-[92px] min-w-0 flex-col gap-1 p-1.5 ${isToday ? "bg-brand-tint" : outside ? "bg-sub" : "bg-surface-default"}`}
              >
                <Link
                  href={`/calendar?view=day&date=${date}`}
                  aria-label={fullDate(`${date}T12:00:00+05:30`)}
                  aria-current={isToday ? "date" : undefined}
                  className={`w-fit font-mono text-xs no-underline ${isToday ? "font-medium text-brand" : outside ? "text-mute" : "text-ink"}`}
                >
                  {Number(date.slice(8))}
                  {isToday && " · Today"}
                </Link>
                {items.slice(0, SHOWN)}
                {items.length > SHOWN && (
                  <Link href={`/calendar?view=day&date=${date}`} className="text-[11px] font-medium text-mute2 no-underline">
                    +{items.length - SHOWN} more
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
