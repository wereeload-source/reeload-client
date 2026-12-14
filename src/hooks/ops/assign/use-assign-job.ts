"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { assignJob } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useAssignJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      jobId,
      reelmakerId,
      replace,
      reason,
    }: {
      jobId: string;
      reelmakerId: string;
      replace?: boolean;
      reason?: string | null;
    }) => assignJob(jobId, reelmakerId, replace, reason),
    onSuccess: () => invalidate(queryClient, queryKeys.assign.all, queryKeys.jobs.all, queryKeys.dashboard.all),
  });
}
