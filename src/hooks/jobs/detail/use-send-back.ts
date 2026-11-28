"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { sendBack } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useSendBack() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, note }: { jobId: string; note: string }) => sendBack(jobId, note),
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
