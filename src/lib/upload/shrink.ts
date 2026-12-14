/** Makes a 1080p copy of a video on the phone itself, with the phone's own video chip (WebCodecs). */
import { isVideo, MIN_BYTES, planShrink, shrunkName, sourceKey } from "@/lib/upload/plan";
import { createSaved, findSaved, removeSaved } from "@/lib/upload/store";
import type { UploadKind } from "@/lib/uploader";

/** Without private file storage the copy is built in memory, which phones only survive up to here. */
const MEMORY_LIMIT = 700 * 1024 * 1024;

export type Prepared =
  | { result: "shrunk"; file: File }
  | { result: "original" }
  /** Not shrunk: the reelmaker decides, so no data is spent without them knowing. */
  | { result: "choose"; reason: ChoiceReason };

/** "failed" is a shrink that stopped part way, often because the person left the app, and can be tried again. */
export type ChoiceReason = "hdr" | "unsupported" | "failed";

export interface PrepareInput {
  jobId: string;
  kind: UploadKind;
  file: File;
  /** Shrink even though the colours may shift (HDR). */
  force?: boolean;
  onProgress: (done: number) => void;
  signal: AbortSignal;
}

/** Fetched ahead of time, so choosing videos still works if the signal goes afterwards. */
export const loadShrinker = () => import("mediabunny");

export async function prepareVideo({ jobId, kind, file, force, onProgress, signal }: PrepareInput): Promise<Prepared> {
  if (!isVideo(file) || file.size < MIN_BYTES) return { result: "original" };
  const source = sourceKey(file);
  const saved = await findSaved(jobId, kind, source);
  if (saved) return { result: "shrunk", file: saved };
  if (typeof VideoEncoder === "undefined") return { result: "choose", reason: "unsupported" };

  try {
    const { ALL_FORMATS, BlobSource, BufferTarget, Conversion, Input, Mp4OutputFormat, Output, Quality, StreamTarget } =
      await loadShrinker();
    const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
    const video = await input.getPrimaryVideoTrack();
    if (!video) return { result: "choose", reason: "unsupported" };
    const audio = await input.getPrimaryAudioTrack();
    // Measured from the video itself: phones' recordings often declare only their first few seconds.
    const duration = await input.computeDuration();
    const plan = planShrink({
      size: file.size,
      duration,
      width: await video.getDisplayWidth(),
      height: await video.getDisplayHeight(),
      fps: (await video.computePacketStats(120)).averagePacketRate,
      hdr: !force && (await video.hasHighDynamicRange()),
    });
    if (plan.action === "keep") {
      if (plan.reason === "already-small") return { result: "original" };
      return { result: "choose", reason: plan.reason === "hdr" ? "hdr" : "unsupported" };
    }

    const name = shrunkName(file.name, Math.random().toString(36).slice(2, 6));
    const disk = await createSaved(jobId, kind, source, name);
    if (!disk && plan.estimate > MEMORY_LIMIT) return { result: "choose", reason: "unsupported" };
    const memory = new BufferTarget();
    let shown = 0;
    const output = new Output({
      format: new Mp4OutputFormat({ fastStart: disk ? false : "in-memory" }),
      target: disk ? new StreamTarget(disk.writable, { chunked: true }) : memory,
    });

    try {
      const conversion = await Conversion.init({
        input,
        output,
        tracks: "primary",
        showWarnings: false,
        video: {
          ...plan.resize,
          codec: "avc",
          quality: new Quality({ bitrate: plan.bitrate }),
          forceTranscode: true,
          // Progress is counted frame by frame: the library's own figure stops at the file's declared length.
          process: (sample) => {
            const done = Math.min(sample.timestamp / duration, 1);
            if (done - shown >= 0.01) {
              shown = done;
              onProgress(done);
            }
            return sample;
          },
        },
      });
      const kept = conversion.utilizedTracks.map((t) => t.type);
      // A copy that lost its picture or its sound is worse than no copy.
      if (!conversion.isValid || !kept.includes("video") || (audio && !kept.includes("audio"))) {
        await removeSaved(jobId, kind, source);
        return { result: "choose", reason: "unsupported" };
      }
      const cancel = () => void conversion.cancel();
      signal.addEventListener("abort", cancel, { once: true });
      if (signal.aborted) throw new DOMException("Aborted", "AbortError");
      await conversion.execute();
      signal.removeEventListener("abort", cancel);

      const small = disk ? await disk.commit() : new File([memory.buffer!], name, { type: "video/mp4" });
      if (small.size >= file.size * 0.95) {
        await removeSaved(jobId, kind, source);
        return { result: "original" };
      }
      return { result: "shrunk", file: small };
    } catch (error) {
      await removeSaved(jobId, kind, source);
      throw error;
    }
  } catch (error) {
    if (signal.aborted) throw error;
    return { result: "choose", reason: "failed" };
  }
}
