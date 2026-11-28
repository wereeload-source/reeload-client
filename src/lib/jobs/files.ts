import type { UploadRow } from "@/lib/types";

/** The files a client could receive: finished uploads, not the check-in proof photos. */
export const finishedFiles = (uploads: UploadRow[]): UploadRow[] => uploads.filter((u) => u.kind !== "proof" && u.status === "complete");
