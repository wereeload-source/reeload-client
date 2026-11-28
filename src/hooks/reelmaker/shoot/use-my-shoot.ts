"use client";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/queryKeys";
import { getMyShoot } from "@/lib/api/shoots";
import { UUID } from "@/lib/links";

export function useMyShoot(jobId: string) {
  return useQuery({ queryKey: queryKeys.shoots.detail(jobId), queryFn: () => getMyShoot(jobId), enabled: UUID.test(jobId) });
}
