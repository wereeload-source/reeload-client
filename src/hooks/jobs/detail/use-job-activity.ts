"use client";
import { useQuery } from "@tanstack/react-query";
import { getJobActivity } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";
import { UUID } from "@/lib/links";

export function useJobActivity(jobId: string) {
  return useQuery({ queryKey: queryKeys.jobs.activity(jobId), queryFn: () => getJobActivity(jobId), enabled: UUID.test(jobId) });
}
