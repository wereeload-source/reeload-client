"use client";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useSyncExternalStore } from "react";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { abortUpload } from "@/lib/api/uploads";
import { formatErrorMessage } from "@/lib/errors";
import { createUploadQueue, type QueueItem } from "@/lib/upload/queue";
import { loadShrinker, prepareVideo } from "@/lib/upload/shrink";
import { listSaved, removeSaved } from "@/lib/upload/store";
import { isConnectionProblem, keepAwake, uploadFile } from "@/lib/uploader";

const RETRY_MS = 20_000;
const NONE: QueueItem[] = [];
let shared: ReturnType<typeof createUploadQueue> | null = null;

/** One queue for the whole app, so leaving a screen does not stop an upload. */
function queue() {
  if (shared) return shared;
  let busy = false;
  let release = () => {};
  const warn = (e: BeforeUnloadEvent) => e.preventDefault();
  const stayAwake = async () => {
    const next = await keepAwake();
    release();
    if (busy) release = next;
    else next();
  };
  const q = createUploadQueue({
    prepare: prepareVideo,
    send: uploadFile,
    discard: abortUpload,
    restore: listSaved,
    forget: removeSaved,
    online: () => navigator.onLine,
    isConnectionProblem,
    message: formatErrorMessage,
    onBusy(next) {
      busy = next;
      if (busy) {
        window.addEventListener("beforeunload", warn);
        void stayAwake();
      } else {
        window.removeEventListener("beforeunload", warn);
        release();
      }
    },
  });
  // The "online" event does not fire when a weak signal merely recovers, so also try on a timer.
  window.addEventListener("online", () => q.retryOffline());
  window.setInterval(() => navigator.onLine && q.retryOffline(), RETRY_MS);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    q.retryOffline();
    if (busy) void stayAwake();
  });
  shared = q;
  return q;
}

export function useResumeUploads() {
  useEffect(() => {
    void queue().restore();
  }, []);
}

function watchOnline(listener: () => void) {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
}

/** The videos picked for one job and what can be done with them. */
export function useShootUploads(jobId: string) {
  const queryClient = useQueryClient();
  const all = useSyncExternalStore(
    (listener) => queue().subscribe(listener),
    () => queue().snapshot(),
    () => NONE,
  );
  const online = useSyncExternalStore(
    watchOnline,
    () => navigator.onLine,
    () => true,
  );
  const items = all.filter((i) => i.jobId === jobId);
  const finished = items.filter((i) => i.state === "done").length;

  useEffect(() => {
    void loadShrinker().catch(() => {});
  }, []);
  useEffect(() => {
    if (finished) void invalidate(queryClient, queryKeys.jobs.uploads(jobId), queryKeys.review.all);
  }, [finished, jobId, queryClient]);

  return { items, online, queue: queue() };
}
