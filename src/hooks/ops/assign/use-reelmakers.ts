"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getReelmakers } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useReelmakers(params?: Params) {
  return useQuery({ queryKey: queryKeys.assign.reelmakers(params), queryFn: () => getReelmakers(params) });
}
