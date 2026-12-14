"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import type { ExtraTimeDecision } from "@/lib/api/ops";
import { decideExtraTime } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useDecideExtraTime() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ extraId, decision }: { extraId: string; decision: ExtraTimeDecision }) => decideExtraTime(extraId, decision),
    onSuccess: () => invalidate(queryClient, queryKeys.review.all, queryKeys.priceChanges.all, queryKeys.dashboard.all, queryKeys.jobs.all),
  });
}
