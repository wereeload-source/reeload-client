"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import type { RecordPaymentInput } from "@/lib/api/money";
import { recordPayment } from "@/lib/api/money";
import { queryKeys } from "@/lib/api/queryKeys";

export function useRecordPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ jobId, input }: { jobId: string; input: RecordPaymentInput }) => recordPayment(jobId, input),
    onSuccess: (_data, variables) =>
      invalidate(queryClient, queryKeys.payments.all, queryKeys.jobs.detail(variables.jobId), queryKeys.dashboard.all),
  });
}
