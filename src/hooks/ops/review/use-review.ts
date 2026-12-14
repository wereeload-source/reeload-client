"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getReview } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useReview(params?: Params) {
  return useQuery({ queryKey: queryKeys.review.list(params), queryFn: () => getReview(params), placeholderData: keepPreviousData });
}
