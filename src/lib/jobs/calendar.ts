import { clock, istDate } from "@/lib/format";
import type { BoardJob } from "@/lib/types";
import type { Tone } from "./status";

/** A YYYY-MM-DD India date moved by some days. */
export const shiftDay = (date: string, days: number): string =>
  istDate(new Date(new Date(`${date}T12:00:00+05:30`).getTime() + days * 86_400_000));

/** "2026-12" moved by some months. */
export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split("-").map(Number);
  const index = y * 12 + (m - 1) + by;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}`;
}

/** Monday first. */
const weekday = (date: string) => (new Date(`${date}T12:00:00+05:30`).getUTCDay() + 6) % 7;

/** The full Monday-to-Sunday weeks that cover a month. */
export function monthDays(month: string): string[] {
  const first = `${month}-01`;
  const last = shiftDay(`${shiftMonth(month, 1)}-01`, -1);
  const start = shiftDay(first, -weekday(first));
  const end = shiftDay(last, 6 - weekday(last));
  const days: string[] = [];
  for (let d = start; d <= end; d = shiftDay(d, 1)) days.push(d);
  return days;
}

/** Red: nobody booked. Purple: asked. Blue: accepted or on site. Green: files in or later. */
export function shootTone(job: Pick<BoardJob, "status" | "reelmakers">): Tone {
  if (!job.reelmakers.length) return "bad";
  if (job.status === "accepted" || job.status === "reached") return "info";
  if (job.status === "assigned" || job.status === "confirmed") return "pend";
  return "ok";
}

export const CALENDAR_LEGEND: { tone: Tone; label: string }[] = [
  { tone: "bad", label: "Unassigned" },
  { tone: "pend", label: "Assigned" },
  { tone: "info", label: "Accepted or reached" },
  { tone: "ok", label: "Uploaded or later" },
  { tone: "neutral", label: "On leave" },
];

/** Minutes after midnight, India time. */
export function minuteOfDay(iso: string): number {
  const [h, m] = new Date(iso)
    .toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false })
    .split(":")
    .map(Number);
  return h * 60 + m;
}

/** The hours the day grid shows: 8 AM to 9 PM, stretched to fit an earlier or later shoot. */
export function dayBounds(jobs: Pick<BoardJob, "starts_at" | "duration_minutes">[]): { from: number; to: number } {
  let from = 8;
  let to = 21;
  for (const j of jobs) {
    const start = minuteOfDay(j.starts_at);
    from = Math.min(from, Math.floor(start / 60));
    to = Math.max(to, Math.ceil(Math.min(1440, start + (j.duration_minutes ?? 60)) / 60));
  }
  return { from, to };
}

/** True when some part of the leave falls on the India date. */
export const onDay = (leave: { starts_at: string; ends_at: string }, date: string) =>
  new Date(leave.starts_at) < new Date(`${shiftDay(date, 1)}T00:00:00+05:30`) &&
  new Date(leave.ends_at) > new Date(`${date}T00:00:00+05:30`);

/** "7 PM", "10:30 AM" */
export const hourLabel = (iso: string) => clock(iso).replace(":00", "");

/** Stacks shoots that overlap in one row: which line each sits on, and how many lines the row needs. */
export function lanes<T extends Pick<BoardJob, "starts_at" | "duration_minutes">>(jobs: T[]) {
  const ends: number[] = [];
  const placed = [...jobs]
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at))
    .map((job) => {
      const start = Date.parse(job.starts_at);
      let lane = ends.findIndex((end) => end <= start);
      if (lane < 0) lane = ends.length;
      ends[lane] = start + (job.duration_minutes ?? 60) * 60_000;
      return { job, lane };
    });
  return { placed, count: Math.max(1, ends.length) };
}
