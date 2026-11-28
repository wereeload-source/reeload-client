"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { markNoticeRead } from "@/lib/api/notifications";
import { queryKeys } from "@/lib/api/queryKeys";

export function useMarkNoticeRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markNoticeRead,
    onSuccess: () => invalidate(queryClient, queryKeys.notifications.all),
  });
}
