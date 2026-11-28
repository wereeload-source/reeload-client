"use client";
import { useQuery } from "@tanstack/react-query";
import { getJob } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";
import { UUID } from "@/lib/links";

export function useJob(jobId: string) {
  return useQuery({ queryKey: queryKeys.jobs.detail(jobId), queryFn: () => getJob(jobId), enabled: UUID.test(jobId) });
}
