"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { completeCheckin } from "@/lib/api/shoots";

export function useCompleteCheckin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, ids }: { jobId: string; ids: { selfie_upload_id: string; location_upload_id: string } }) =>
      completeCheckin(jobId, ids),
    onSuccess: (_data, variables) => invalidate(queryClient, queryKeys.shoots.detail(variables.jobId), queryKeys.review.all),
  });
}
