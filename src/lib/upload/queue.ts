/**
 * A reelmaker's picked videos: each is made smaller if asked, then sent one at a time. It lives outside
 * the screen, so uploads carry on while the person moves around the app, and waits out lost signal.
 */
import { sourceKey } from "@/lib/upload/plan";
import type { ChoiceReason, Prepared, PrepareInput } from "@/lib/upload/shrink";
import type { SavedCopy } from "@/lib/upload/store";
import type { Progress, UploadKind } from "@/lib/uploader";

export type ItemState = "queued" | "preparing" | "choose" | "waiting" | "uploading" | "offline" | "error" | "done";

export interface QueueItem {
  key: string;
  jobId: string;
  kind: UploadKind;
  /** Name and size of what the person picked. */
  name: string;
  originalSize: number;
  source: string;
  /** What will actually be sent: the pick itself, or its small copy. */
  file: File;
  state: ItemState;
  smaller: boolean;
  prepared: number;
  sent: number;
  uploadId?: string;
  message?: string;
  reason?: ChoiceReason;
  force?: boolean;
}

export interface QueueDeps {
  prepare: (input: PrepareInput) => Promise<Prepared>;
  send: (input: {
    jobId: string;
    kind: UploadKind;
    file: File;
    signal: AbortSignal;
    onStart: (uploadId: string) => void;
    onProgress: (p: Progress) => void;
  }) => Promise<unknown>;
  discard: (uploadId: string) => Promise<unknown>;
  restore: () => Promise<SavedCopy[]>;
  forget: (jobId: string, kind: UploadKind, source: string) => Promise<unknown>;
  online: () => boolean;
  /** True when trying again by itself makes sense (no signal), false when the server said no. */
  isConnectionProblem: (error: unknown) => boolean;
  message: (error: unknown) => string;
  onBusy?: (busy: boolean) => void;
}

export function createUploadQueue(deps: QueueDeps) {
  let items: QueueItem[] = [];
  let preparing: string | null = null;
  let sending: string | null = null;
  let busy = false;
  const aborters = new Map<string, AbortController>();
  const listeners = new Set<() => void>();

  const find = (key: string) => items.find((i) => i.key === key);
  const set = (next: QueueItem[]) => {
    items = next;
    const nowBusy = items.some((i) => i.state === "queued" || i.state === "preparing" || i.state === "waiting" || i.state === "uploading");
    if (nowBusy !== busy) {
      busy = nowBusy;
      deps.onBusy?.(busy);
    }
    for (const listener of listeners) listener();
  };
  const patch = (key: string, next: Partial<QueueItem>) => set(items.map((i) => (i.key === key ? { ...i, ...next } : i)));

  function pump() {
    void prepareNext();
    void sendNext();
  }

  async function prepareNext() {
    const item = !preparing && items.find((i) => i.state === "queued");
    if (!item) return;
    preparing = item.key;
    const controller = new AbortController();
    aborters.set(item.key, controller);
    patch(item.key, { state: "preparing", prepared: 0, message: undefined });
    try {
      const out = await deps.prepare({
        jobId: item.jobId,
        kind: item.kind,
        file: item.file,
        force: item.force,
        signal: controller.signal,
        onProgress: (prepared) => !controller.signal.aborted && patch(item.key, { prepared }),
      });
      if (!controller.signal.aborted) {
        if (out.result === "shrunk") patch(item.key, { state: "waiting", file: out.file, smaller: true });
        else if (out.result === "original") patch(item.key, { state: "waiting", smaller: false });
        else patch(item.key, { state: "choose", reason: out.reason });
      }
    } catch (error) {
      if (!controller.signal.aborted) patch(item.key, { state: "choose", reason: "failed", message: deps.message(error) });
    } finally {
      preparing = null;
      pump();
    }
  }

  async function sendNext() {
    const item = !sending && items.find((i) => i.state === "waiting");
    if (!item) return;
    if (!deps.online()) {
      set(items.map((i) => (i.state === "waiting" ? { ...i, state: "offline" } : i)));
      return;
    }
    sending = item.key;
    const controller = new AbortController();
    aborters.set(item.key, controller);
    patch(item.key, { state: "uploading", message: undefined });
    try {
      await deps.send({
        jobId: item.jobId,
        kind: item.kind,
        file: item.file,
        signal: controller.signal,
        onStart: (uploadId) => patch(item.key, { uploadId }),
        onProgress: (p) => !controller.signal.aborted && patch(item.key, { sent: p.sent }),
      });
      patch(item.key, { state: "done", sent: item.file.size });
      if (item.smaller) await deps.forget(item.jobId, item.kind, item.source);
    } catch (error) {
      if (!controller.signal.aborted)
        patch(item.key, { state: deps.isConnectionProblem(error) ? "offline" : "error", message: deps.message(error) });
    } finally {
      sending = null;
      pump();
    }
  }

  const blank = (jobId: string, kind: UploadKind, source: string) => ({
    key: `${jobId}:${kind}:${source}`,
    jobId,
    kind,
    source,
    prepared: 0,
    sent: 0,
  });

  function append(next: QueueItem[]) {
    const fresh = next.filter((n) => {
      const old = find(n.key);
      return !old || old.state === "done" || old.state === "error";
    });
    set([...items.filter((i) => !fresh.some((n) => n.key === i.key)), ...fresh]);
    pump();
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    snapshot: () => items,
    /** `shrink` false sends every file exactly as picked. */
    add(jobId: string, kind: UploadKind, files: File[], shrink: boolean) {
      append(
        files.map((file) => ({
          ...blank(jobId, kind, sourceKey(file)),
          name: file.name,
          originalSize: file.size,
          file,
          smaller: false,
          state: shrink ? "queued" : "waiting",
        })),
      );
    },
    /** Small copies made earlier, still on the phone: send them without asking for the videos again. */
    async restore() {
      const saved = await deps.restore();
      append(
        saved
          .map(({ jobId, kind, source, file }) => ({
            ...blank(jobId, kind, source),
            name: source.slice(source.indexOf("-") + 1),
            originalSize: Number.parseInt(source, 10) || file.size,
            file,
            smaller: true,
            state: "waiting" as const,
          }))
          .filter((n) => !find(n.key)),
      );
    },
    retry(key: string) {
      const item = find(key);
      if (item?.state === "offline" || item?.state === "error") {
        patch(key, { state: "waiting", message: undefined });
        pump();
      }
    },
    retryOffline() {
      if (!items.some((i) => i.state === "offline")) return;
      set(items.map((i) => (i.state === "offline" ? { ...i, state: "waiting", message: undefined } : i)));
      pump();
    },
    sendOriginal(key: string) {
      if (find(key)?.state !== "choose") return;
      patch(key, { state: "waiting", smaller: false, reason: undefined, message: undefined });
      pump();
    },
    shrinkAgain(key: string) {
      if (find(key)?.reason !== "failed") return;
      patch(key, { state: "queued", reason: undefined, message: undefined });
      pump();
    },
    shrinkAnyway(key: string) {
      if (find(key)?.state !== "choose") return;
      patch(key, { state: "queued", force: true, reason: undefined, message: undefined });
      pump();
    },
    async remove(key: string) {
      const item = find(key);
      if (!item) return;
      aborters.get(key)?.abort();
      set(items.filter((i) => i.key !== key));
      await deps.forget(item.jobId, item.kind, item.source);
      if (item.uploadId && item.state !== "done") await deps.discard(item.uploadId);
    },
  };
}
