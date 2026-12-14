"use client";
import { Button, toast } from "@heroui/react";
import { Copy, Link2 } from "lucide-react";
import { useState } from "react";
import { RevokeLinks } from "@/components/jobs/detail/actions";
import { CheckInput } from "@/components/shared/fields";
import { Chip, Details, Panel, type Tone } from "@/components/ui";
import { useCreateShareLink } from "@/hooks/jobs/detail/use-create-share-link";
import { formatErrorMessage } from "@/lib/errors";
import { dateClock, shortDate } from "@/lib/format";
import { linkContents, maskLink } from "@/lib/jobs/share";
import type { Job, ShareLink, UploadRow } from "@/lib/types";

type Props = {
  job: Job;
  links: ShareLink[];
  uploads: UploadRow[];
  /** How long a new link lasts, from the Admin setting. */
  days?: number;
  allowRaw: boolean;
  admin: boolean;
};

const CHIP: Record<string, { label: string; tone: Tone }> = {
  locked: { label: "Locked", tone: "neutral" },
  ready: { label: "Ready", tone: "ok" },
  active: { label: "Active", tone: "ok" },
  expired: { label: "Expired", tone: "neutral" },
  revoked: { label: "Revoked", tone: "bad" },
  nofiles: { label: "No files", tone: "neutral" },
};

const note = (text: React.ReactNode) => <p className="m-0 text-[13px] leading-5 text-mute2">{text}</p>;

/** The client's download link: what a new one would hold, the live one, or why there is none. */
export function DownloadLinkCard({ job, links, uploads, days, allowRaw, admin }: Props) {
  const create = useCreateShareLink();
  const [raw, setRaw] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  const active = links.filter((l) => l.state === "active");
  const latest = active[0] ?? links[0];
  const done = uploads.filter((u) => u.status === "complete");
  const gone = !!job.deadlines && Date.parse(job.deadlines.edited_deletes_at) < Date.now() && !done.some((u) => u.kind === "edited");
  const locked = job.status === "released";
  const state = active.length ? "active" : gone ? "nofiles" : locked ? "locked" : latest ? latest.state : "ready";
  const mayCreate = state !== "nofiles" && (!locked || admin);

  async function make() {
    try {
      const made = await create.mutateAsync({ jobId: job.id, includeRaw: allowRaw && raw });
      setUrl(made.url);
      await navigator.clipboard?.writeText(made.url).catch(() => undefined);
      toast.success("Link created and copied");
    } catch (e) {
      toast.danger(formatErrorMessage(e));
    }
  }

  async function copy(link: string) {
    try {
      await navigator.clipboard.writeText(link);
      toast.success("Link copied");
    } catch {
      toast.danger("Could not copy. Select the address and copy it.", { description: link });
    }
  }

  const chip = CHIP[state];
  return (
    <Panel
      title="Download link"
      icon={Link2}
      className={state === "ready" ? "border border-brand" : ""}
      aside={
        <Chip tone={chip.tone} dot>
          {chip.label}
        </Chip>
      }
    >
      {state === "locked" && note("Available once the job is Paid.")}
      {state === "locked" && admin && note("As Admin you can send it early. This is recorded.")}
      {state === "expired" &&
        note(
          `Ran out on ${dateClock(latest.expires_at)}.${job.deadlines ? ` Files still exist until ${shortDate(job.deadlines.edited_deletes_at)}.` : ""}`,
        )}
      {state === "revoked" &&
        note(`Revoked${latest.revoked_by_name ? ` by ${latest.revoked_by_name}` : ""} on ${dateClock(latest.revoked_at)}.`)}
      {state === "nofiles" && note("All files passed their deletion date. A link can no longer be created.")}

      {state === "ready" && (
        <>
          <Details
            items={[
              { label: "Includes", value: linkContents(done, allowRaw && raw) },
              !allowRaw && { label: "Raw files", value: "Not included (Admin setting)" },
              !!days && { label: "Valid for", value: `${days} days` },
            ]}
          />
          {allowRaw && <CheckInput name="include_raw" label="Include raw files" isSelected={raw} onChange={setRaw} />}
        </>
      )}

      {state === "active" && (
        <>
          {url ? (
            <div className="flex items-center gap-2 rounded-md bg-sub px-3 py-1.5">
              <code className="min-w-0 flex-1 truncate font-mono text-xs">{maskLink(url)}</code>
              <Button isIconOnly size="sm" variant="ghost" aria-label="Copy the link" onPress={() => copy(url)}>
                <Copy aria-hidden className="size-4" />
              </Button>
            </div>
          ) : (
            note("For safety the address is shown only when a link is made. Create a new one to copy it again.")
          )}
          <Details
            items={[
              { label: "Created", value: dateClock(latest.created_at) },
              { label: "Expires", value: dateClock(latest.expires_at) },
              { label: "Raw files", value: latest.include_raw ? "Included" : "Not included" },
              active.length > 1 && { label: "Live links", value: `${active.length} (revoking ends all of them)` },
            ]}
          />
        </>
      )}

      {state === "active" && url && (
        <Button fullWidth onPress={() => copy(url)}>
          Copy link
        </Button>
      )}
      {(mayCreate || state === "locked") && (
        <Button
          fullWidth
          variant={state === "ready" || state === "locked" ? "primary" : "outline"}
          isDisabled={!mayCreate}
          isPending={create.isPending}
          onPress={make}
        >
          {state === "ready" || state === "locked" ? "Create link" : "Create new link"}
        </Button>
      )}
      {state === "active" && <RevokeLinks ids={active.map((l) => l.id)} client={job.client_name} onDone={() => setUrl(null)} />}
    </Panel>
  );
}
