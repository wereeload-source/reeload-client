"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { queryKeys } from "@/lib/api/queryKeys";
import { getMyShoots } from "@/lib/api/shoots";

export function useMyShoots(params: Params) {
  return useQuery({ queryKey: queryKeys.shoots.list(params), queryFn: () => getMyShoots(params) });
}
