"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "@/lib/api/admin";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => invalidate(queryClient, queryKeys.users.lists()),
  });
}
