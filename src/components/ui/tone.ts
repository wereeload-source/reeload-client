import type { Tone } from "@/lib/jobs/status";

export type { Tone };

/** Soft background, border and text for pills, tiles and blocks. */
export const TONE: Record<Tone, string> = {
  ok: "bg-oks text-okt border-okb",
  info: "bg-infos text-infot border-infob",
  warn: "bg-warns text-warnt border-warnb",
  bad: "bg-bads text-badt border-badb",
  crit: "bg-crits text-critt border-critb",
  pend: "bg-pends text-pendt border-pendb",
  brand: "bg-brand-tint text-brand border-brand-200",
  neutral: "bg-neutrals text-neutral border-neutralb",
};

/** Text colour only, for notes and numbers. */
export const TONE_TEXT: Record<Tone, string> = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  bad: "text-bad",
  crit: "text-crit",
  pend: "text-pend",
  brand: "text-brand",
  neutral: "text-mute2",
};

/** The solid colour of a tone, for dots and legend swatches. */
export const TONE_DOT: Record<Tone, string> = {
  ok: "bg-ok",
  info: "bg-info",
  warn: "bg-warn",
  bad: "bg-bad",
  crit: "bg-crit",
  pend: "bg-pend",
  brand: "bg-brand",
  neutral: "bg-neutral",
};
