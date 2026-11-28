"use client";
import { useQuery } from "@tanstack/react-query";
import { getExtraTime } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function usePendingExtraTime() {
  const params = { decision: "pending" };
  return useQuery({ queryKey: queryKeys.review.extraTime(params), queryFn: () => getExtraTime(params) });
}
