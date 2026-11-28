"use client";
import { useQuery } from "@tanstack/react-query";
import { getLedgerJob } from "@/lib/api/money";
import { queryKeys } from "@/lib/api/queryKeys";

/** One job's payments (null until a job is picked). */
export function useLedgerJob(jobId: string | null) {
  return useQuery({ queryKey: queryKeys.payments.detail(jobId ?? ""), queryFn: () => getLedgerJob(jobId ?? ""), enabled: !!jobId });
}
