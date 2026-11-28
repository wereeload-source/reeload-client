"use client";
import { useMutation } from "@tanstack/react-query";
import { resetUserPassword } from "@/lib/api/admin";

export function useResetUserPassword() {
  return useMutation({
    mutationFn: ({ userId, password }: { userId: string; password: string }) => resetUserPassword(userId, password),
  });
}
