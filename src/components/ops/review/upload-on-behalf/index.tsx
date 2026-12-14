"use client";
import { Button, Modal, ProgressBar, toast } from "@heroui/react";
import { CircleCheck, CloudUpload, Eye, FileImage, FileVideo, FolderOpen, Pause, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { useMe } from "@/components/auth/session-gate";
import { SelectInput } from "@/components/shared/fields";
import { Callout } from "@/components/ui";
import { useOpenDownload } from "@/hooks/jobs/detail/use-open-download";
import { type QueuedFile, useUploadQueue } from "@/hooks/ops/review/use-upload-queue";
import { formatErrorMessage } from "@/lib/errors";
import { fileSize, shortDate, timeRange } from "@/lib/format";
import type { ReviewRow } from "@/lib/types";
import type { UploadKind } from "@/lib/uploader";

const KINDS = [
  { id: "raw", label: "Raw" },
  { id: "edited", label: "Edited" },
];

function IconButton({ label, onPress, children }: { label: string; onPress: () => void; children: React.ReactNode }) {
  return (
    <Button isIconOnly size="sm" variant="ghost" aria-label={label} onPress={onPress} className="text-mute2">
      {children}
    </Button>
  );
}

function FileRow({
  item,
  queue,
  onView,
}: {
  item: QueuedFile;
  queue: ReturnType<typeof useUploadQueue>;
  onView: (uploadId: string) => void;
}) {
  const { file, state } = item;
  const Icon = file.type.startsWith("image/") ? FileImage : FileVideo;
  const percent = file.size ? Math.floor((item.sent / file.size) * 100) : 0;
  const line =
    state === "done"
      ? `${fileSize(file.size)} · Uploaded just now`
      : state === "waiting"
        ? `${fileSize(file.size)} · Waiting`
        : state === "error"
          ? item.error
          : `${fileSize(item.sent)} of ${fileSize(file.size)} · ${percent}%${state === "paused" ? " · Paused" : ""}`;

  return (
    <li className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5">
      <span aria-hidden className="grid size-8 flex-none place-items-center rounded-md bg-sub text-mute2">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium">{file.name}</span>
        {(state === "uploading" || state === "paused") && (
          <ProgressBar aria-label={`${file.name} progress`} value={percent} className="my-1">
            <ProgressBar.Track>
              <ProgressBar.Fill />
            </ProgressBar.Track>
          </ProgressBar>
        )}
        <span className={`block truncate font-mono text-xs ${state === "error" ? "text-badt" : "text-mute"}`}>{line}</span>
      </span>
      {state === "done" ? (
        <>
          <CircleCheck aria-hidden className="size-4 flex-none text-okt" />
          {item.uploadId && (
            <IconButton label={`View ${file.name}`} onPress={() => onView(item.uploadId as string)}>
              <Eye aria-hidden className="size-4" />
            </IconButton>
          )}
        </>
      ) : (
        <>
          {state === "uploading" && (
            <IconButton label={`Pause ${file.name}`} onPress={() => queue.pause(item.key)}>
              <Pause aria-hidden className="size-4" />
            </IconButton>
          )}
          {(state === "paused" || state === "error") && (
            <IconButton label={`Carry on with ${file.name}`} onPress={() => queue.resume(item.key)}>
              <Play aria-hidden className="size-4" />
            </IconButton>
          )}
          <IconButton label={`Cancel ${file.name}`} onPress={() => queue.remove(item)}>
            <X aria-hidden className="size-4" />
          </IconButton>
        </>
      )}
    </li>
  );
}

/** Operations sends a late reelmaker's files for them. The files are recorded under both names. */
export function UploadOnBehalf({ row, onClose }: { row: ReviewRow; onClose: () => void }) {
  const me = useMe();
  const queue = useUploadQueue(row.id, row.reelmaker_id as string);
  const open = useOpenDownload();
  const input = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<UploadKind>(row.raw_overdue ? "raw" : "edited");
  const [over, setOver] = useState(false);
  const length = Math.round((Date.parse(row.ends_at) - Date.parse(row.starts_at)) / 60_000);

  const leave = () => {
    if (queue.busy) toast.warning("Upload stopped. Choose the same files again to carry on.");
    queue.stopAll();
    onClose();
  };
  const view = (uploadId: string) => open.mutateAsync(uploadId).catch((e) => toast.danger(formatErrorMessage(e)));

  return (
    <Modal.Backdrop isOpen isDismissable={false} onOpenChange={(next) => !next && leave()}>
      <Modal.Container>
        <Modal.Dialog className="sm:max-w-[520px]">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Heading>Upload on behalf of {row.reelmaker}</Modal.Heading>
            <div className="text-sm text-mute">
              {row.code} · {row.client_name} · {shortDate(row.starts_at)}, {timeRange(row.starts_at, length)} · {row.area || row.city}
            </div>
          </Modal.Header>
          <Modal.Body className="grid gap-3">
            <SelectInput name="kind" label="File type" value={kind} onChange={(k) => setKind(k as UploadKind)} options={KINDS} />
            <section
              aria-label="Drop files here"
              onDragOver={(e) => {
                e.preventDefault();
                setOver(true);
              }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setOver(false);
                queue.add([...e.dataTransfer.files], kind);
              }}
              className={`flex flex-col items-center gap-1.5 rounded-lg border border-dashed px-4 py-6 text-center ${over ? "border-brand bg-brand-tint" : "border-line bg-sub"}`}
            >
              <CloudUpload aria-hidden className="size-6 text-brand" />
              <p className="m-0 text-sm font-medium">Drag &amp; drop files here</p>
              <p className="m-0 text-xs text-mute">or browse from your computer</p>
              <Button size="sm" variant="outline" onPress={() => input.current?.click()}>
                <FolderOpen aria-hidden className="size-4" /> Browse files
              </Button>
              <p className="m-0 text-xs text-mute">{kind === "raw" ? "Raw files from the shoot" : "Finished reels and photos"}</p>
              <input
                ref={input}
                type="file"
                multiple
                accept="video/*,image/*"
                aria-label="Files to upload"
                className="hidden"
                onChange={(e) => {
                  queue.add([...(e.target.files ?? [])], kind);
                  e.target.value = "";
                }}
              />
            </section>
            {queue.items.length > 0 && (
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {queue.items.map((item) => (
                  <FileRow key={item.key} item={item} queue={queue} onView={view} />
                ))}
              </ul>
            )}
            <Callout>
              Recorded as uploaded by {me.full_name} for {row.reelmaker}. Keep this page open until every file finishes.
            </Callout>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="tertiary" onPress={leave}>
              Close
            </Button>
            <Button isDisabled={queue.busy || !queue.items.some((i) => i.state === "done")} onPress={leave}>
              Done
            </Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
