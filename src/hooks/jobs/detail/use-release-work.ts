"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { releaseWork } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useReleaseWork() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (jobId: string) => releaseWork(jobId),
    onSuccess: (_data, variables) =>
      invalidate(
        queryClient,
        queryKeys.jobs.detail(variables),
        queryKeys.jobs.lists(),
        queryKeys.dashboard.all,
        queryKeys.review.all,
        queryKeys.payments.all,
      ),
  });
}
