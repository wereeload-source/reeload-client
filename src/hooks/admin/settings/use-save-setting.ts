"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveSetting } from "@/lib/api/admin";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";

export function useSaveSetting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ key, value }: { key: string; value: number | boolean }) => saveSetting(key, value),
    onSuccess: () => invalidate(queryClient, queryKeys.settings.all),
  });
}
