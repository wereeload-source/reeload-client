"use client";
import { Button } from "@heroui/react";
import { FileImage, Files, FileVideo } from "lucide-react";
import { useState } from "react";
import { DownloadFile } from "@/components/jobs/detail/actions";
import { Panel } from "@/components/ui";
import { dateClock, fileSize, shortDate } from "@/lib/format";
import type { Deadlines, UploadRow } from "@/lib/types";

const SHOWN = 4;

function Section({ title, note, files }: { title: string; note: string; files: UploadRow[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? files : files.slice(0, SHOWN);
  return (
    <section aria-label={title} className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="m-0 text-[13px] font-semibold">{title}</h3>
        <span className="text-xs text-mute">{note}</span>
      </div>
      {files.length === 0 ? (
        <p className="m-0 text-[13px] text-mute">Nothing uploaded yet.</p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4">
          {shown.map((f) => {
            const Icon = f.content_type?.startsWith("image/") ? FileImage : FileVideo;
            return (
              <li key={f.id} className="flex min-w-0 flex-col gap-1">
                <span aria-hidden className="grid h-20 place-items-center rounded-md border border-line bg-sub text-mute">
                  <Icon className="size-5" />
                </span>
                <span className="truncate text-xs font-medium" title={f.file_name}>
                  {f.file_name}
                </span>
                <span className="truncate text-xs text-mute">
                  {fileSize(f.size_bytes)}
                  {f.on_behalf_of_name ? ` · by ${f.uploaded_by_name}` : ""}
                </span>
                <DownloadFile id={f.id} />
              </li>
            );
          })}
        </ul>
      )}
      {files.length > SHOWN && (
        <Button size="sm" variant="ghost" className="self-start" onPress={() => setAll((v) => !v)}>
          {all ? "Show fewer" : `Show all ${files.length}`}
        </Button>
      )}
    </section>
  );
}

/** Everything uploaded for a job: the check-in photos, the raw files and the edited reels. */
export function FilesCard({ uploads, deadlines }: { uploads: UploadRow[]; deadlines?: Deadlines | null }) {
  const done = uploads.filter((u) => u.status === "complete");
  const of = (kind: UploadRow["kind"]) => done.filter((u) => u.kind === kind).sort((x, y) => x.file_name.localeCompare(y.file_name));
  const raw = of("raw");
  const edited = of("edited");
  const latest = edited.map((u) => u.created_at).sort((a, b) => Date.parse(b) - Date.parse(a))[0];

  return (
    <Panel
      title="Files"
      icon={Files}
      aside={deadlines && `Raw deletes ${shortDate(deadlines.raw_deletes_at)} · Edited ${shortDate(deadlines.edited_deletes_at)}`}
    >
      <Section title="Check-in photos" note="Taken live · kept with the job" files={of("proof")} />
      <Section title="Raw" note={`${raw.length} ${raw.length === 1 ? "file" : "files"}`} files={raw} />
      <Section
        title="Edited"
        note={`${edited.length} ${edited.length === 1 ? "reel" : "reels"}${latest ? ` · uploaded ${dateClock(latest)}` : ""}`}
        files={edited}
      />
    </Panel>
  );
}
