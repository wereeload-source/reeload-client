/** The mockup's five pill tones. */
export type Tone = "ok" | "info" | "warn" | "bad" | "neutral";

/** Soft background + text colour for pills and tiles. */
export const TONE: Record<Tone, string> = {
  ok: "bg-oks text-ok",
  info: "bg-infos text-info",
  warn: "bg-warns text-warn",
  bad: "bg-bads text-bad",
  neutral: "bg-neutrals text-neutral",
};

/** Text colour only, for notes and numbers. */
export const TONE_TEXT: Record<Tone, string> = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  bad: "text-bad",
  neutral: "text-mute2",
};
