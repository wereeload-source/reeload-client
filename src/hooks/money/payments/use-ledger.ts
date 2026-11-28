"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getLedger } from "@/lib/api/money";
import { queryKeys } from "@/lib/api/queryKeys";

export function useLedger(params: Params) {
  return useQuery({ queryKey: queryKeys.payments.list(params), queryFn: () => getLedger(params) });
}
