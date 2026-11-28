"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changePassword } from "@/lib/api/auth";

/** The API signs the account out everywhere, so the cache is dropped too. */
export function useChangePassword() {
  const queryClient = useQueryClient();
  return useMutation({ mutationFn: changePassword, onSuccess: () => queryClient.clear() });
}
