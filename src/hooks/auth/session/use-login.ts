"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/lib/api/auth";
import { queryKeys } from "@/lib/api/queryKeys";

/** Signs in (the API sets the cookies) and starts a fresh cache, so nothing from a previous person shows. */
export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: login,
    onSuccess: ({ user }) => {
      queryClient.clear();
      queryClient.setQueryData(queryKeys.auth.me(), user);
    },
  });
}
