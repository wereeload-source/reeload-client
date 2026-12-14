import { endpoints } from "./endpoints";
import { get, post } from "./helpers";

export interface Part {
  PartNumber: number;
  ETag: string;
  Size: number;
}

export interface CreateUploadInput {
  job_id: string;
  kind: string;
  file_name: string;
  size_bytes: number;
  content_type: string;
  on_behalf_of: string | null;
}

export const createUpload = (input: CreateUploadInput) => post<{ upload_id: string; parts: Part[] }>(endpoints.uploads.base, input);
export const signUploadPart = (uploadId: string, partNumber: number) =>
  post<{ url: string }>(endpoints.uploads.signPart(uploadId), { part_number: partNumber });
export const completeUpload = (uploadId: string, parts: { PartNumber: number; ETag: string }[]) =>
  post(endpoints.uploads.complete(uploadId), { parts });
export const abortUpload = (uploadId: string) => post(endpoints.uploads.abort(uploadId));
export const createProofPhoto = (input: { job_id: string; which: "selfie" | "location"; size_bytes: number }) =>
  post<{ upload_id: string; url: string }>(endpoints.uploads.proof, input);
export const getDownloadUrl = (uploadId: string) => get<{ url: string }>(endpoints.uploads.download(uploadId));
