"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { abortUpload } from "@/lib/api/uploads";

/** Throws away an unfinished upload. */
export function useAbortUpload(jobId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (uploadId: string) => abortUpload(uploadId),
    onSettled: () => invalidate(queryClient, queryKeys.jobs.uploads(jobId)),
  });
}
