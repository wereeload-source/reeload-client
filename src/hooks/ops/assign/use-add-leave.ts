"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { addLeave } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useAddLeave() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addLeave,
    onSuccess: () => invalidate(queryClient, queryKeys.assign.leave(), queryKeys.assign.queue()),
  });
}
