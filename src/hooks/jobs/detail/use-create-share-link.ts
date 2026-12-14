"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { createShareLink } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useCreateShareLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, includeRaw }: { jobId: string; includeRaw: boolean }) => createShareLink(jobId, includeRaw),
    // The first link also moves a paid job to Delivered, so the job and its activity reload too.
    onSuccess: () => invalidate(queryClient, queryKeys.jobs.all, queryKeys.dashboard.all),
  });
}
