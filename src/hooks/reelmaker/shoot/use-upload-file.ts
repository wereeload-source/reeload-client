"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { uploadFile } from "@/lib/uploader";

type UploadFileInput = Parameters<typeof uploadFile>[0];

/** Uploads one file straight to storage in resumable parts, then refreshes the job's file list. */
export function useUploadFile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UploadFileInput) => uploadFile(input),
    onSettled: (_data, _error, variables) => invalidate(queryClient, queryKeys.jobs.uploads(variables.jobId), queryKeys.review.all),
  });
}
