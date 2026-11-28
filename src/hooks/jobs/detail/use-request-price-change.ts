"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import type { PriceChangeInput } from "@/lib/api/jobs";
import { requestPriceChange } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useRequestPriceChange() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, input }: { jobId: string; input: PriceChangeInput }) => requestPriceChange(jobId, input),
    onSuccess: (_data, variables) =>
      invalidate(
        queryClient,
        queryKeys.jobs.detail(variables.jobId),
        queryKeys.jobs.lists(),
        queryKeys.dashboard.all,
        queryKeys.priceChanges.all,
      ),
  });
}
