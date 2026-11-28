"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getHours } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

/** Booked plus extra hours per reelmaker for one month ("2026-11"). */
export function useHours(params: Params) {
  return useQuery({ queryKey: queryKeys.hours.list(params), queryFn: () => getHours(params) });
}
