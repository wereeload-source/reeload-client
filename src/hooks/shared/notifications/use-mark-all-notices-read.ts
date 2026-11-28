"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { markAllNoticesRead } from "@/lib/api/notifications";
import { queryKeys } from "@/lib/api/queryKeys";

export function useMarkAllNoticesRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markAllNoticesRead,
    onSuccess: () => invalidate(queryClient, queryKeys.notifications.all),
  });
}
