"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import type { ExtraTimeInput } from "@/lib/api/jobs";
import { addExtraTime } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useAddExtraTime() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, input }: { jobId: string; input: ExtraTimeInput }) => addExtraTime(jobId, input),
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
