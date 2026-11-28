"use client";
import { useMutation } from "@tanstack/react-query";
import { verifyCheckinCode } from "@/lib/api/shoots";

export function useVerifyCheckinCode() {
  return useMutation({
    mutationFn: ({ jobId, code }: { jobId: string; code: string }) => verifyCheckinCode(jobId, code),
  });
}
