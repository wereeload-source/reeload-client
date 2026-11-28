"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import type { RescheduleInput } from "@/lib/api/jobs";
import { rescheduleJob } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useRescheduleJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, input }: { jobId: string; input: RescheduleInput }) => rescheduleJob(jobId, input),
    onSuccess: (_data, variables) =>
      invalidate(
        queryClient,
        queryKeys.jobs.detail(variables.jobId),
        queryKeys.jobs.lists(),
        queryKeys.dashboard.all,
        queryKeys.assign.all,
      ),
  });
}
