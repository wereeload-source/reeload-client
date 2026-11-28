/** Reads and checks the values a screen keeps in its address (?date=, ?month=, ?from=, ?s=). */

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

/** "2026-11-28" from the address, or `fallback` when it is missing or not a date. */
export const dateParam = (raw: string | null | undefined, fallback: string): string => (raw && DATE.test(raw) ? raw : fallback);

/** "2026-11" from the address, or `fallback` when it is missing or not a month. */
export const monthParam = (raw: string | null | undefined, fallback: string): string => (raw && MONTH.test(raw) ? raw : fallback);

/** One of the allowed choices, or `fallback`. Search text is capped at `max` characters. */
export const choiceParam = <T extends string>(raw: string | null | undefined, allowed: readonly T[], fallback: T): T =>
  allowed.includes(raw as T) ? (raw as T) : fallback;

export const textParam = (raw: string | null | undefined, max = 80): string => (raw ?? "").slice(0, max);
