"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { listJobs } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useJobs(params: Params) {
  return useQuery({ queryKey: queryKeys.jobs.list(params), queryFn: () => listJobs(params) });
}
