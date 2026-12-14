/** Data saver: what a video is shrunk to, and when shrinking is worth it at all. */

export const SHORT_SIDE = 1080;
const BITRATE = 8_000_000;
const FAST_BITRATE = 12_000_000; // 50 and 60 fps need more for the same picture
const AUDIO_BITRATE = 192_000;
export const MIN_BYTES = 50 * 1024 * 1024;
/** Shrinking costs battery and some quality: only do it when it saves at least a quarter. */
const WORTH_IT = 0.75;

export interface VideoInfo {
  size: number;
  duration: number;
  width: number;
  height: number;
  fps: number;
  hdr: boolean;
}

export type ShrinkPlan =
  | { action: "shrink"; bitrate: number; estimate: number; resize: { width?: number; height?: number } }
  | { action: "keep"; reason: "already-small" | "hdr" | "unreadable"; bitrate?: number; estimate?: number };

export function planShrink(v: VideoInfo): ShrinkPlan {
  if (!(v.duration > 0 && v.width > 0 && v.height > 0)) return { action: "keep", reason: "unreadable" };
  const bitrate = v.fps > 40 ? FAST_BITRATE : BITRATE;
  const estimate = Math.round((v.duration * (bitrate + AUDIO_BITRATE)) / 8);
  if (v.size < MIN_BYTES || estimate > v.size * WORTH_IT) return { action: "keep", reason: "already-small" };
  if (v.hdr) return { action: "keep", reason: "hdr", bitrate, estimate };
  return { action: "shrink", bitrate, estimate, resize: resizeFor(v.width, v.height) };
}

/** Brings the short side down to 1080 and never scales anything up. */
export function resizeFor(width: number, height: number): { width?: number; height?: number } {
  if (Math.min(width, height) <= SHORT_SIDE) return {};
  return width < height ? { width: SHORT_SIDE } : { height: SHORT_SIDE };
}

export const isVideo = (file: { name: string; type: string }) =>
  file.type.startsWith("video/") || /\.(mov|mp4|m4v|webm|mkv)$/i.test(file.name);

/** The token keeps two different encodes of one video from ever resuming into each other. */
export const shrunkName = (name: string, token: string) => `${name.replace(/\.[^.]+$/, "")}-small-${token}.mp4`;

export const sourceKey = (file: { name: string; size: number }) => `${file.size}-${file.name.replace(/[\\/]/g, "_")}`;
