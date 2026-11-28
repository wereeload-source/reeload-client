"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import type { AdvanceInput } from "@/lib/api/jobs";
import { recordAdvance } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useRecordAdvance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, input }: { jobId: string; input: AdvanceInput }) => recordAdvance(jobId, input),
    onSuccess: (_data, variables) =>
      invalidate(
        queryClient,
        queryKeys.jobs.detail(variables.jobId),
        queryKeys.jobs.lists(),
        queryKeys.dashboard.all,
        queryKeys.payments.all,
      ),
  });
}
