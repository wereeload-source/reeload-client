"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getAssignQueue } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useAssignQueue(params?: Params) {
  return useQuery({
    queryKey: queryKeys.assign.queue(params),
    queryFn: () => getAssignQueue(params),
    placeholderData: keepPreviousData,
  });
}
