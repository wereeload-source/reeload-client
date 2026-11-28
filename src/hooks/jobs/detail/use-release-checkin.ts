"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { releaseCheckin } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useReleaseCheckin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, reason }: { jobId: string; reason: string }) => releaseCheckin(jobId, reason),
    onSuccess: (_data, variables) =>
      invalidate(
        queryClient,
        queryKeys.jobs.detail(variables.jobId),
        queryKeys.jobs.lists(),
        queryKeys.dashboard.all,
        queryKeys.review.all,
      ),
  });
}
