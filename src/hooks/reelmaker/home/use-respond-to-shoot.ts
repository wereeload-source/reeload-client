"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import type { RespondInput } from "@/lib/api/shoots";
import { respondToShoot } from "@/lib/api/shoots";

export function useRespondToShoot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, input }: { jobId: string; input: RespondInput }) => respondToShoot(jobId, input),
    onSuccess: () => invalidate(queryClient, queryKeys.shoots.all, queryKeys.notifications.all),
  });
}
