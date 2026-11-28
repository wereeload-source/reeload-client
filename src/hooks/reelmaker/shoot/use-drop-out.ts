"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { dropOutOfShoot } from "@/lib/api/shoots";

export function useDropOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, reason }: { jobId: string; reason: string }) => dropOutOfShoot(jobId, reason),
    onSuccess: () => invalidate(queryClient, queryKeys.shoots.all),
  });
}
