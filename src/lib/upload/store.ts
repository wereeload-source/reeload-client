/**
 * Small copies are kept in the browser's private file storage until they have uploaded, so they can be
 * sent later without internet now, and a half-sent upload resumes from the very same bytes.
 */
import type { UploadKind } from "@/lib/uploader";

const ROOT = "shoot-uploads";
/** Written after the copy is complete; a folder without it is a half-made copy. */
const READY = "ready";

export const canSave = () =>
  typeof navigator !== "undefined" &&
  !!navigator.storage?.getDirectory &&
  typeof FileSystemFileHandle !== "undefined" &&
  "createWritable" in FileSystemFileHandle.prototype;

async function folder(path: string[], create: boolean): Promise<FileSystemDirectoryHandle> {
  let dir = await navigator.storage.getDirectory();
  for (const name of [ROOT, ...path]) dir = await dir.getDirectoryHandle(name, { create });
  return dir;
}

const asVideo = (file: File) => new File([file], file.name, { type: "video/mp4", lastModified: file.lastModified });

async function readReady(dir: FileSystemDirectoryHandle): Promise<File | null> {
  try {
    const name = await (await (await dir.getFileHandle(READY)).getFile()).text();
    const file = await (await dir.getFileHandle(name)).getFile();
    return file.size > 0 ? asVideo(file) : null;
  } catch {
    return null;
  }
}

/** A file on the phone to write a new copy into; `commit` marks it complete. */
export async function createSaved(jobId: string, kind: UploadKind, source: string, name: string) {
  if (!canSave()) return null;
  await removeSaved(jobId, kind, source);
  const dir = await folder([jobId, kind, source], true);
  const handle = await dir.getFileHandle(name, { create: true });
  return {
    writable: await handle.createWritable(),
    async commit(): Promise<File> {
      const mark = await (await dir.getFileHandle(READY, { create: true })).createWritable();
      await mark.write(name);
      await mark.close();
      return asVideo(await handle.getFile());
    },
  };
}

export async function findSaved(jobId: string, kind: UploadKind, source: string): Promise<File | null> {
  if (!canSave()) return null;
  try {
    return await readReady(await folder([jobId, kind, source], false));
  } catch {
    return null;
  }
}

export interface SavedCopy {
  jobId: string;
  kind: UploadKind;
  source: string;
  file: File;
}

async function subfolders(dir: FileSystemDirectoryHandle) {
  const found: [string, FileSystemDirectoryHandle][] = [];
  for await (const [name, handle] of dir.entries())
    if (handle.kind === "directory") found.push([name, handle as FileSystemDirectoryHandle]);
  return found;
}

/** Every copy still waiting to be sent, on any job. */
export async function listSaved(): Promise<SavedCopy[]> {
  if (!canSave()) return [];
  const found: SavedCopy[] = [];
  try {
    for (const [jobId, job] of await subfolders(await folder([], false))) {
      for (const [kind, dir] of await subfolders(job)) {
        for (const [source, copy] of await subfolders(dir)) {
          const file = await readReady(copy);
          if (file) found.push({ jobId, kind: kind as UploadKind, source, file });
        }
      }
    }
  } catch {
    // Nothing has been saved yet.
  }
  return found;
}

export async function removeSaved(jobId: string, kind: UploadKind, source: string): Promise<void> {
  if (!canSave()) return;
  try {
    await (await folder([jobId, kind], false)).removeEntry(source, { recursive: true });
  } catch {
    // Already gone.
  }
}
