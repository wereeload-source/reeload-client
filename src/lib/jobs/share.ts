import type { UploadRow } from "@/lib/types";

const count = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;

/** What a new download link would hold: "2 edited reels and 3 photos". */
export function linkContents(files: Pick<UploadRow, "kind" | "content_type">[], withRaw: boolean): string {
  const edited = files.filter((f) => f.kind === "edited");
  const photos = edited.filter((f) => f.content_type?.startsWith("image/")).length;
  const reels = edited.length - photos;
  const raw = withRaw ? files.filter((f) => f.kind === "raw").length : 0;
  const parts = [reels && count(reels, "edited reel"), photos && count(photos, "photo"), raw && count(raw, "raw file")].filter(
    Boolean,
  ) as string[];
  if (!parts.length) return "No edited files yet";
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

/** "…/d/7fK2…q9Xa": enough to tell links apart without showing the key. */
export function maskLink(url: string): string {
  const key = url.split("#")[1] ?? "";
  return key.length > 8 ? `…/d/${key.slice(0, 4)}…${key.slice(-4)}` : "…/d/";
}
