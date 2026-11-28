"use client";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/queryKeys";
import { getMyCheckin } from "@/lib/api/shoots";

/** Where the check-in has got to; loaded once the reelmaker has accepted. */
export function useMyCheckin(jobId: string, enabled: boolean) {
  return useQuery({ queryKey: queryKeys.shoots.checkin(jobId), queryFn: () => getMyCheckin(jobId), enabled });
}
