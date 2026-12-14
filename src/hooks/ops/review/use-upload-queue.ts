"use client";
import { useEffect, useRef, useState } from "react";
import { useAbortUpload } from "@/hooks/ops/review/use-abort-upload";
import { useUploadFile } from "@/hooks/reelmaker/shoot/use-upload-file";
import { formatErrorMessage } from "@/lib/errors";
import type { UploadKind } from "@/lib/uploader";

export type QueuedFile = {
  key: string;
  file: File;
  kind: UploadKind;
  state: "waiting" | "uploading" | "paused" | "done" | "error";
  sent: number;
  uploadId?: string;
  error?: string;
};

/** Files picked for one job, sent one after the other. Each can be paused, carried on or thrown away. */
export function useUploadQueue(jobId: string, onBehalfOf: string) {
  const [items, setItems] = useState<QueuedFile[]>([]);
  const [turn, setTurn] = useState(0);
  const running = useRef<string | null>(null);
  const aborters = useRef(new Map<string, AbortController>());
  const upload = useUploadFile();
  const abort = useAbortUpload(jobId);
  const patch = (key: string, next: Partial<QueuedFile>) => setItems((all) => all.map((i) => (i.key === key ? { ...i, ...next } : i)));

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new file or a finished one starts the next; nothing else should.
  useEffect(() => {
    if (running.current) return;
    const next = items.find((i) => i.state === "waiting");
    if (!next) return;
    running.current = next.key;
    const controller = new AbortController();
    aborters.current.set(next.key, controller);
    patch(next.key, { state: "uploading", error: undefined });
    upload
      .mutateAsync({
        jobId,
        kind: next.kind,
        file: next.file,
        onBehalfOf,
        signal: controller.signal,
        onStart: (uploadId) => patch(next.key, { uploadId }),
        onProgress: (p) => !controller.signal.aborted && patch(next.key, { sent: p.sent }),
      })
      .then(() => patch(next.key, { state: "done", sent: next.file.size }))
      .catch((error) => {
        if (!controller.signal.aborted) patch(next.key, { state: "error", error: formatErrorMessage(error) });
      })
      .finally(() => {
        running.current = null;
        setTurn((n) => n + 1);
      });
  }, [items, turn]);

  const stop = (key: string) => aborters.current.get(key)?.abort();

  return {
    items,
    busy: items.some((i) => i.state === "waiting" || i.state === "uploading"),
    add(files: File[], kind: UploadKind) {
      const picked = files.map((file) => ({ key: `${kind}:${file.name}:${file.size}`, file, kind, state: "waiting" as const, sent: 0 }));
      setItems((all) => [...all, ...picked.filter((p) => !all.some((i) => i.key === p.key))]);
    },
    pause(key: string) {
      patch(key, { state: "paused" });
      stop(key);
    },
    resume(key: string) {
      patch(key, { state: "waiting" });
    },
    remove(item: QueuedFile) {
      stop(item.key);
      setItems((all) => all.filter((i) => i.key !== item.key));
      if (item.uploadId && item.state !== "done") abort.mutate(item.uploadId);
    },
    /** Leaving: stop sending. What reached storage is kept, so picking the same file later carries on. */
    stopAll() {
      for (const controller of aborters.current.values()) controller.abort();
      setItems([]);
    },
  };
}
