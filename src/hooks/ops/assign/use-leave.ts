"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getLeave } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useLeave(params?: Params) {
  return useQuery({ queryKey: queryKeys.assign.leave(params), queryFn: () => getLeave(params), placeholderData: keepPreviousData });
}
