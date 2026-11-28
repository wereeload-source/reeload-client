"use client";
import { useQuery } from "@tanstack/react-query";
import { getCandidates } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

/** Reelmakers who are free, booked or on leave for one unassigned job. */
export function useCandidates(jobId: string | undefined) {
  return useQuery({ queryKey: queryKeys.jobs.candidates(jobId ?? ""), queryFn: () => getCandidates(jobId ?? ""), enabled: !!jobId });
}
