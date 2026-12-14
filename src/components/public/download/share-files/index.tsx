import { Alert, Card } from "@heroui/react";
import { Clock3, Play } from "lucide-react";
import { DownloadAll } from "@/components/public/download/download-all";
import { LinkButton } from "@/components/shared/link-button";
import { fileSize, longDay } from "@/lib/format";
import type { PublicShare } from "@/lib/types";

const ext = (name: string) => (name.split(".").pop() ?? "").toUpperCase();

/** Expired or broken link: what happened and who to ask. */
export function ShareProblem({ message, expired }: { message: string; expired: boolean }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-10 text-center">
      <div className="flex size-[72px] items-center justify-center rounded-full bg-neutrals">
        <Clock3 aria-hidden className="size-8 text-neutral" strokeWidth={1.8} />
      </div>
      <h1 className="m-0 text-[26px] font-bold tracking-tight">{message}</h1>
      <p className="m-0 max-w-[300px] text-[15px] leading-relaxed text-mute2">
        {expired ? "Download links work for 7 days. " : ""}Ask your contact at Reeload and they will send you a new one.
      </p>
    </main>
  );
}

/** The client's edited reels and raw files, each with Download, and Download all. */
export function ShareFiles({ data }: { data: PublicShare }) {
  const edited = data.files.filter((f) => f.kind === "edited");
  const raw = data.files.filter((f) => f.kind === "raw");
  return (
    <>
      <main className="flex flex-1 flex-col gap-[18px] px-5 py-[22px]">
        <div>
          <h1 className="m-0 text-[28px] font-bold leading-tight tracking-tight">Your reels are ready</h1>
          <p className="m-0 mt-1.5 text-sm text-mute2">
            {data.client}
            {data.shot_on ? ` · shot on ${longDay(data.shot_on)}` : ""}
          </p>
        </div>
        <Alert status="warning" className="bg-warns">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description className="text-[13px] font-medium text-[#6b4000]">
              This link works until {longDay(data.expires_at)}. Please download your files before then.
            </Alert.Description>
          </Alert.Content>
        </Alert>

        {edited.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="m-0 text-[17px] font-semibold">Edited reels</h2>
            {edited.map((f) => (
              <Card key={f.url} className="gap-0 overflow-hidden p-0">
                <div className="flex h-[150px] items-center justify-center bg-brand">
                  <div className="flex size-[52px] items-center justify-center rounded-full bg-brand-700">
                    <Play aria-hidden className="size-[22px] fill-white text-white" />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2.5 px-3.5 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-[15px] font-semibold">{f.name}</div>
                    <div className="text-xs text-mute">
                      {fileSize(f.size_bytes)} · {ext(f.name)}
                    </div>
                  </div>
                  <LinkButton href={f.url} external className="bg-ink">
                    Download
                  </LinkButton>
                </div>
              </Card>
            ))}
          </section>
        )}

        {raw.length > 0 && (
          <section className="flex flex-col gap-2.5">
            <h2 className="m-0 text-[17px] font-semibold">Raw files</h2>
            {raw.map((f) => (
              <Card key={f.url} className="flex-row items-center justify-between gap-2.5 px-3.5 py-3">
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-semibold">{f.name}</div>
                  <div className="text-xs text-mute">
                    {fileSize(f.size_bytes)} · {ext(f.name)}
                  </div>
                </div>
                <LinkButton href={f.url} external variant="outline">
                  Download
                </LinkButton>
              </Card>
            ))}
          </section>
        )}

        {!data.files.length && <p className="m-0 text-mute">The files are no longer available.</p>}
        <p className="m-0 text-xs leading-normal text-mute">
          Files are kept for a limited time and then deleted automatically. A deleted file cannot be downloaded.
        </p>
      </main>
      {data.files.length > 1 && (
        <footer className="sticky bottom-0 flex-none border-t border-line bg-paper px-5 pb-[18px] pt-3">
          <DownloadAll urls={data.files.map((f) => f.url)} />
        </footer>
      )}
    </>
  );
}
