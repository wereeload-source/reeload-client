"use client";
import { Button, Card, ProgressBar, ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { Upload, WifiOff, X } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "@/components/shared/icon-button";
import { useShootUploads } from "@/hooks/reelmaker/shoot/use-shoot-uploads";
import { fileSize } from "@/lib/format";
import type { UploadRow } from "@/lib/types";
import type { ItemState, QueueItem } from "@/lib/upload/queue";
import type { ChoiceReason } from "@/lib/upload/shrink";
import type { UploadKind } from "@/lib/uploader";

const LOOK: Record<ItemState, { label: string; color: "accent" | "success" | "warning"; text: string }> = {
  queued: { label: "Waiting to be made smaller", color: "accent", text: "text-mute" },
  preparing: { label: "Making smaller", color: "accent", text: "text-ink" },
  waiting: { label: "Waiting", color: "accent", text: "text-mute" },
  uploading: { label: "Uploading", color: "accent", text: "text-ink" },
  choose: { label: "Your choice", color: "warning", text: "text-warn" },
  offline: { label: "Waiting for internet", color: "warning", text: "text-warn" },
  error: { label: "Failed", color: "warning", text: "text-warn" },
  done: { label: "Done", color: "success", text: "text-ok" },
};

const progress = (i: QueueItem) => Math.floor(i.state === "preparing" ? i.prepared * 100 : (i.sent / Math.max(i.file.size, 1)) * 100);

function Pair<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: [{ id: T; label: string }, { id: T; label: string }];
}) {
  return (
    <ToggleButtonGroup
      aria-label={label}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={new Set([value])}
      onSelectionChange={(keys) => onChange(([...keys][0] as T) ?? value)}
      className="w-full"
    >
      <ToggleButton id={options[0].id} className="flex-1">
        {options[0].label}
      </ToggleButton>
      <ToggleButton id={options[1].id} className="flex-1">
        <ToggleButtonGroup.Separator />
        {options[1].label}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}

const WHY: Record<ChoiceReason, string> = {
  hdr: "This is an HDR video. Making it smaller can change its colours.",
  unsupported: "This phone cannot make this video smaller.",
  failed: "Making this video smaller stopped before it finished. Stay in the app and try again.",
};

function ItemCard({ item, queue }: { item: QueueItem; queue: ReturnType<typeof useShootUploads>["queue"] }) {
  const look = LOOK[item.state];
  const moving = item.state === "uploading" || item.state === "preparing";
  return (
    <Card className="gap-2 rounded-xl px-3.5 py-3">
      <ProgressBar value={progress(item)} aria-label={item.name} size="sm" color={look.color} className="gap-2">
        <div className="flex w-full justify-between gap-2 text-[13px]">
          <span className="truncate font-mono font-semibold">{item.name}</span>
          <span className={`font-semibold whitespace-nowrap ${look.text}`}>{moving ? `${look.label} ${progress(item)}%` : look.label}</span>
        </div>
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
      <div className="flex items-center justify-between gap-2 text-xs text-mute">
        <span>{item.smaller ? `${fileSize(item.originalSize)} → ${fileSize(item.file.size)}` : fileSize(item.originalSize)}</span>
        {item.state !== "done" && (
          <IconButton label={`Remove ${item.name}`} onPress={() => void queue.remove(item.key)}>
            <X aria-hidden className="size-4" />
          </IconButton>
        )}
      </div>

      {item.state === "choose" && (
        <>
          <div className="text-xs text-warn">
            {WHY[item.reason ?? "unsupported"]} The original uses about {fileSize(item.originalSize)} of data.
          </div>
          <div className="flex flex-wrap gap-2">
            {item.reason === "failed" && (
              <Button size="sm" variant="outline" onPress={() => queue.shrinkAgain(item.key)}>
                Try again
              </Button>
            )}
            {item.reason === "hdr" && (
              <Button size="sm" variant="outline" onPress={() => queue.shrinkAnyway(item.key)}>
                Make smaller anyway
              </Button>
            )}
            <Button size="sm" variant="outline" onPress={() => queue.sendOriginal(item.key)}>
              Upload original
            </Button>
          </div>
        </>
      )}

      {(item.state === "offline" || item.state === "error") && (
        <div className="flex items-center justify-between gap-2 text-xs text-warn">
          <span>{item.message ?? "No internet."}</span>
          <Button size="sm" variant="outline" onPress={() => queue.retry(item.key)}>
            Try now
          </Button>
        </div>
      )}
    </Card>
  );
}

/** Step 3 of shoot day: choose videos; they are made smaller if wanted and sent as signal allows. */
export function ShootUploads({ jobId, existing }: { jobId: string; existing: UploadRow[] }) {
  const [kind, setKind] = useState<UploadKind>("raw");
  // Raw footage saves data by default; edited reels are what the client gets, so they go untouched.
  const [shrink, setShrink] = useState<Record<UploadKind, boolean>>({ raw: true, edited: false });
  const { items, online, queue } = useShootUploads(jobId);
  const input = useRef<HTMLInputElement>(null);
  const done = existing.filter((f) => f.status === "complete" && f.kind !== "proof");

  return (
    <>
      <Pair
        label="File type"
        value={kind}
        onChange={setKind}
        options={[
          { id: "raw", label: "Raw files" },
          { id: "edited", label: "Edited reels" },
        ]}
      />
      <div className="rounded-lg bg-warns px-3 py-2.5 text-[13px] font-medium text-warn">
        {kind === "raw" ? "Raw files are due 2 hours after the shoot ends." : "Edited reels are due the day after the shoot."}
      </div>
      <Pair
        label="Video quality"
        value={shrink[kind] ? "small" : "original"}
        onChange={(v) => setShrink((s) => ({ ...s, [kind]: v === "small" }))}
        options={[
          { id: "small", label: "Save data" },
          { id: "original", label: "Original quality" },
        ]}
      />
      <p className="m-0 text-xs leading-normal text-mute2">
        {shrink[kind]
          ? "Large videos are made smaller (1080p) on this phone before they are sent. This needs no internet."
          : "Files are sent exactly as they are. A long video can use a lot of data."}
      </p>
      {/* No `capture` attribute: the phone offers Photos / gallery. */}
      <input
        ref={input}
        type="file"
        accept="image/*,video/*"
        multiple
        hidden
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          if (files.length) queue.add(jobId, kind, files, shrink[kind]);
          e.target.value = "";
        }}
      />
      <Button
        fullWidth
        size="lg"
        variant="outline"
        className="min-h-14 border-2 border-dashed border-[#9aa1ae] text-[15px]"
        onPress={() => input.current?.click()}
      >
        <Upload aria-hidden className="size-5" /> Choose from Photos
      </Button>

      {!online && (
        <div role="status" className="flex gap-2 rounded-lg bg-warns px-3 py-2.5 text-[13px] text-warn">
          <WifiOff aria-hidden className="mt-0.5 size-4 shrink-0" />
          No internet. Uploads wait and carry on by themselves when it is back.
        </div>
      )}

      {items.map((item) => (
        <ItemCard key={item.key} item={item} queue={queue} />
      ))}
      <p className="m-0 text-xs leading-normal text-mute2">
        Little data or no signal? Choose your videos now and upload later on Wi-Fi, or hand the files to Operations to upload for you. Keep
        this app open while files are waiting.
      </p>

      {done.length > 0 && (
        <Card className="gap-2 p-4">
          <h2 className="m-0 text-base font-semibold">Already uploaded</h2>
          {done.map((f) => (
            <div key={f.id} className="flex justify-between gap-2 border-b border-line2 py-1.5 text-sm last:border-0">
              <span className="truncate font-mono text-[13px]">{f.file_name}</span>
              <span className="whitespace-nowrap text-mute">
                {f.kind === "edited" ? "Edited" : "Raw"} · {fileSize(f.size_bytes)}
              </span>
            </div>
          ))}
        </Card>
      )}
    </>
  );
}
