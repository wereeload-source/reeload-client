"use client";
import { useQuery } from "@tanstack/react-query";
import { getJobUploads } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useJobUploads(jobId: string, enabled = true) {
  return useQuery({ queryKey: queryKeys.jobs.uploads(jobId), queryFn: () => getJobUploads(jobId), enabled });
}
