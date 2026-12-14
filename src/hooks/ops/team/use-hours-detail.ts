"use client";
import { useQuery } from "@tanstack/react-query";
import { getHoursDetail } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";
import { UUID } from "@/lib/links";

export function useHoursDetail(reelmakerId: string, month: string) {
  const params = { month };
  return useQuery({
    queryKey: queryKeys.hours.detail(reelmakerId, params),
    queryFn: () => getHoursDetail(reelmakerId, params),
    enabled: UUID.test(reelmakerId),
  });
}
