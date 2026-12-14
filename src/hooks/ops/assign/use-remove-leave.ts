"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { removeLeave } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useRemoveLeave() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeLeave,
    onSuccess: () => invalidate(queryClient, queryKeys.assign.all, queryKeys.jobs.all),
  });
}
