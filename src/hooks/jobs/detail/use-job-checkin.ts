"use client";
import { useQuery } from "@tanstack/react-query";
import { getJobCheckin } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useJobCheckin(jobId: string, enabled: boolean) {
  return useQuery({ queryKey: queryKeys.jobs.checkin(jobId), queryFn: () => getJobCheckin(jobId), enabled });
}
