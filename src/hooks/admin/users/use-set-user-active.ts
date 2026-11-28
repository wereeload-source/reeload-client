"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { setUserActive } from "@/lib/api/admin";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";

export function useSetUserActive() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, active }: { userId: string; active: boolean }) => setUserActive(userId, active),
    onSuccess: () => invalidate(queryClient, queryKeys.users.lists()),
  });
}
