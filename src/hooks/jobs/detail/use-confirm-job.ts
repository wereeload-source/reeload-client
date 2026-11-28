"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { confirmJob } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useConfirmJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (jobId: string) => confirmJob(jobId),
    onSuccess: (_data, variables) =>
      invalidate(queryClient, queryKeys.jobs.detail(variables), queryKeys.jobs.lists(), queryKeys.dashboard.all, queryKeys.assign.all),
  });
}
