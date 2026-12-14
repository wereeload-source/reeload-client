import Link from "next/link";
import { TONE } from "@/components/ui";
import { endOf } from "@/lib/format";
import { dayBounds, hourLabel, lanes, minuteOfDay, onDay, shootTone } from "@/lib/jobs/calendar";
import { jobHref } from "@/lib/links";
import type { BoardJob, CalendarBoard } from "@/lib/types";

const LANE = 46;

const hourName = (h: number) => {
  const n = h % 12 || 12;
  return h === 8 || h === 12 || h === 0 ? `${n} ${h < 12 ? "AM" : "PM"}` : String(n);
};

function Line({
  name,
  note,
  jobs,
  away,
  bounds,
  warn,
}: {
  name: string;
  note: string;
  jobs: BoardJob[];
  away?: boolean;
  bounds: { from: number; to: number };
  warn?: boolean;
}) {
  const hours = bounds.to - bounds.from;
  const { placed, count } = lanes(jobs);
  const percent = (minutes: number) => ((minutes - bounds.from * 60) / (hours * 60)) * 100;
  return (
    <li className={`flex border-b border-line last:border-b-0 ${warn ? "bg-bads" : ""}`}>
      <div className="w-40 flex-none border-r border-line px-3 py-2">
        <div className="truncate text-sm font-medium">{name}</div>
        <div className="truncate text-xs text-mute">{note}</div>
      </div>
      <div
        className="relative flex-1"
        style={{
          height: Math.max(52, count * LANE + 6),
          backgroundImage: "linear-gradient(to right, var(--line) 1px, transparent 1px)",
          backgroundSize: `${100 / hours}% 100%`,
        }}
      >
        {away && <span className={`absolute inset-x-1 top-1 bottom-1 rounded-md border px-2 py-1 text-xs ${TONE.neutral}`}>On leave</span>}
        {placed.map(({ job, lane }) => {
          const minutes = job.duration_minutes ?? 60;
          const from = hourLabel(job.starts_at);
          const to = hourLabel(endOf(job.starts_at, minutes));
          return (
            <Link
              key={job.id}
              href={jobHref(job.id)}
              className={`absolute overflow-hidden rounded-md border px-2 py-1 no-underline ${TONE[shootTone(job)]}`}
              style={{
                left: `calc(${percent(minuteOfDay(job.starts_at))}% + 2px)`,
                width: `calc(${(minutes / (hours * 60)) * 100}% - 4px)`,
                top: lane * LANE + 4,
                height: LANE - 4,
              }}
              title={`${job.client_name}, ${from} – ${to}`}
            >
              <span className="block truncate text-xs font-medium">{job.client_name}</span>
              <span className="block truncate text-[11px] text-mute2">
                {from} – {to}
              </span>
            </Link>
          );
        })}
      </div>
    </li>
  );
}

/** One day as a timeline: unassigned shoots first, then each reelmaker's line. */
export function DayTimeline({ board, date }: { board: CalendarBoard; date: string }) {
  const bounds = dayBounds(board.jobs);
  const unassigned = board.jobs.filter((j) => !j.reelmakers.length);
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-surface-default">
      <div className="min-w-[860px]">
        <div aria-hidden className="flex border-b border-line bg-sub">
          <div className="w-40 flex-none border-r border-line px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-mute2">
            Reelmaker
          </div>
          <div className="flex flex-1">
            {Array.from({ length: bounds.to - bounds.from }, (_, i) => bounds.from + i).map((h) => (
              <div key={h} className="flex-1 border-l border-line px-1.5 py-1.5 font-mono text-[11px] text-mute2 first:border-l-0">
                {hourName(h)}
              </div>
            ))}
          </div>
        </div>
        <ul aria-label="Shoots by reelmaker" className="m-0 list-none p-0">
          {unassigned.length > 0 && (
            <Line
              name="Unassigned"
              note={`${unassigned.length} ${unassigned.length === 1 ? "job" : "jobs"}`}
              jobs={unassigned}
              bounds={bounds}
              warn
            />
          )}
          {board.reelmakers.map((r) => (
            <Line
              key={r.id}
              name={r.full_name}
              note={r.base_city}
              jobs={board.jobs.filter((j) => j.reelmakers.some((x) => x.id === r.id))}
              away={board.leave.some((l) => l.reelmaker_id === r.id && onDay(l, date))}
              bounds={bounds}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
