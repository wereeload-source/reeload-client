"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { queryKeys } from "@/lib/api/queryKeys";
import { getPriceChanges } from "@/lib/api/sales";

export function usePriceChanges(params: Params, enabled = true) {
  return useQuery({ queryKey: queryKeys.priceChanges.list(params), queryFn: () => getPriceChanges(params), enabled });
}
