"use client";
import { useQuery } from "@tanstack/react-query";
import { getShareLinks } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useShareLinks(jobId: string, enabled: boolean) {
  return useQuery({ queryKey: queryKeys.jobs.shareLinks(jobId), queryFn: () => getShareLinks(jobId), enabled });
}
