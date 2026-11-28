"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { revokeShareLink } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useRevokeShareLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: revokeShareLink,
    onSuccess: () => invalidate(queryClient, queryKeys.jobs.details()),
  });
}
