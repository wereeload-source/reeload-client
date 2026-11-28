"use client";
import { useQuery } from "@tanstack/react-query";
import { getJobPayments } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

/** Money for one job: only Admin and Sales may read it, so callers pass `enabled`. */
export function useJobPayments(jobId: string, enabled: boolean) {
  return useQuery({ queryKey: queryKeys.jobs.payments(jobId), queryFn: () => getJobPayments(jobId), enabled });
}
