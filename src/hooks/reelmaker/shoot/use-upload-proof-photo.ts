"use client";
import { useMutation } from "@tanstack/react-query";
import { completeUpload, createProofPhoto } from "@/lib/api/uploads";

/** One check-in photo: ask the API for an upload address, send the picture there, then confirm it. */
export function useUploadProofPhoto() {
  return useMutation({
    mutationFn: async ({ jobId, which, blob }: { jobId: string; which: "selfie" | "location"; blob: Blob }) => {
      const { upload_id, url } = await createProofPhoto({ job_id: jobId, which, size_bytes: blob.size });
      const put = await fetch(url, { method: "PUT", body: blob, headers: { "Content-Type": "image/jpeg" } });
      if (!put.ok) throw new Error("Photo upload failed. Try again.");
      await completeUpload(upload_id, []);
      return upload_id;
    },
  });
}
