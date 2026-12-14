import type { Money } from "@/lib/types";

const TZ = "Asia/Kolkata";

/** Money and counts arrive as numbers or strings like "15000.00". */
export const num = (v: Money | undefined): number => (v === null || v === undefined || v === "" ? 0 : Number(v));

export const inr = (n: Money | undefined) =>
  n === null || n === undefined || n === "" ? "—" : "₹" + Math.round(Number(n)).toLocaleString("en-IN");

export const time = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleTimeString("en-IN", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false }) : "—";

export const day = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString("en-IN", { timeZone: TZ, day: "numeric", month: "short" }) : "—";

export const longDay = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString("en-IN", { timeZone: TZ, weekday: "short", day: "numeric", month: "long" }) : "—";

/** "2026-11-28" for the Indian calendar day an instant falls on. */
export const istDate = (d: Date = new Date()) => d.toLocaleDateString("en-CA", { timeZone: TZ });

export const isToday = (iso: string | null | undefined) => !!iso && istDate(new Date(iso)) === istDate();

export const hours = (minutes: number | null | undefined) => {
  const h = (minutes ?? 0) / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1)}h`;
};

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "?";

export const statusLabel = (s: string) => (s.charAt(0).toUpperCase() + s.slice(1)).replace(/_/g, " ");

export const fileSize = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)} GB` : `${Math.max(0.1, n / 1e6).toFixed(1)} MB`);

/** "2026-12-03" + "09:30" in Indian time -> ISO instant with offset, or null if either is missing. */
export const istInstant = (date: string, hhmm: string): string | null =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) && /^\d{2}:\d{2}$/.test(hhmm) ? `${date}T${hhmm}:00+05:30` : null;

/** "09:30–11:00" for a shoot window. */
export const window_ = (iso: string | null | undefined, minutes: number | null | undefined) =>
  iso ? `${time(iso)}–${time(new Date(new Date(iso).getTime() + (minutes ?? 0) * 60_000).toISOString())}` : "—";

/** "in 11 h" / "in 4 days" until a start time, as the mockup flags unassigned jobs. */
export const startsIn = (hoursLeft: number | null | undefined) => {
  if (hoursLeft === null || hoursLeft === undefined) return "no date";
  if (hoursLeft < 0) return "started";
  if (hoursLeft < 48) return `in ${Math.max(1, Math.round(hoursLeft))} h`;
  return `in ${Math.round(hoursLeft / 24)} days`;
};

/** "Saturday, 28 November 2026" in Indian time. */
export const fullDay = (d: Date = new Date()) =>
  d.toLocaleDateString("en-IN", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** "Sat, 28 November · 10:30" for a start time. */
export const dayTime = (iso: string | null | undefined) => (iso ? `${longDay(iso)} · ${time(iso)}` : "No date yet");

/* The design's date and time styles, all in Indian time. */
const part = (iso: string, options: Intl.DateTimeFormatOptions, locale = "en-GB") =>
  new Date(iso).toLocaleString(locale, { timeZone: TZ, ...options });

/** "Tue, 15 Dec 2026" */
export const fullDate = (iso: string | null | undefined) =>
  iso ? part(iso, { weekday: "short", day: "2-digit", month: "short", year: "numeric" }) : "—";

/** "15 Dec 2026" */
export const dateOnly = (iso: string | null | undefined) => (iso ? part(iso, { day: "2-digit", month: "short", year: "numeric" }) : "—");

/** "15 Dec" */
export const shortDate = (iso: string | null | undefined) => (iso ? part(iso, { day: "2-digit", month: "short" }) : "—");

/** "4:00 PM" */
export const clock = (iso: string | null | undefined) =>
  iso ? part(iso, { hour: "numeric", minute: "2-digit", hour12: true }, "en-US").replace(/\s/g, " ") : "—";

/** "15 Dec, 3:00 PM" */
export const dateClock = (iso: string | null | undefined) => (iso ? `${shortDate(iso)}, ${clock(iso)}` : "—");

/** "11 Dec 2026, 6:12 PM" */
export const stamp = (iso: string | null | undefined) => (iso ? `${dateOnly(iso)}, ${clock(iso)}` : "—");

export const endOf = (iso: string, minutes: number) => new Date(new Date(iso).getTime() + minutes * 60_000).toISOString();

/** "4:00 – 6:00 PM", or "10:00 AM – 12:00 PM" when the shoot crosses noon. */
export const timeRange = (iso: string | null | undefined, minutes: number | null | undefined) => {
  if (!iso) return "—";
  if (!minutes) return clock(iso);
  const from = clock(iso);
  const to = clock(endOf(iso, minutes));
  return from.slice(-2) === to.slice(-2) ? `${from.slice(0, -3)} – ${to}` : `${from} – ${to}`;
};

/** "38 h 30 min", "2 h", "45 min" */
export const duration = (minutes: number | null | undefined) => {
  const m = Math.round(minutes ?? 0);
  const h = Math.floor(m / 60);
  const rest = m % 60;
  if (!h) return `${rest} min`;
  return rest ? `${h} h ${rest} min` : `${h} h`;
};

/** "+91 90140 66218" for an Indian number; anything else is shown as stored. */
export const phone = (raw: string | null | undefined) => {
  if (!raw) return "—";
  const d = raw.replace(/\D/g, "");
  const ten = d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 10 ? d : null;
  return ten ? `+91 ${ten.slice(0, 5)} ${ten.slice(5)}` : raw;
};

/** "December 2026" for "2026-12". */
export const monthName = (month: string) => part(`${month}-15T12:00:00+05:30`, { month: "long", year: "numeric" });

/** "just now", "10 min ago", "2 h ago", "Yesterday", then the date. */
export function timeAgo(iso: string, now = new Date()) {
  const minutes = Math.floor((now.getTime() - Date.parse(iso)) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const then = istDate(new Date(iso));
  if (then === istDate(now)) return `${Math.floor(minutes / 60)} h ago`;
  return then === istDate(new Date(now.getTime() - 86_400_000)) ? "Yesterday" : day(iso);
}
