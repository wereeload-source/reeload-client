"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { setAgreedAmount, type UpdateJobInput, updateJob } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

/** Saves a draft's details, and its agreed amount when that changed. */
export function useUpdateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ jobId, job, amount }: { jobId: string; job: UpdateJobInput; amount?: number }) => {
      await updateJob(jobId, job);
      if (amount !== undefined) await setAgreedAmount(jobId, amount);
    },
    onSuccess: () => invalidate(queryClient, queryKeys.jobs.all, queryKeys.payments.all, queryKeys.clients.all),
  });
}
