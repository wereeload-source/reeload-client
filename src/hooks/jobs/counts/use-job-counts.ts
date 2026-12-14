"use client";
import { useQuery } from "@tanstack/react-query";
import { getJobCounts } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

/** The numbers on the job tabs and menu badges. */
export function useJobCounts(enabled = true) {
  return useQuery({ queryKey: queryKeys.jobs.counts(), queryFn: getJobCounts, enabled });
}
