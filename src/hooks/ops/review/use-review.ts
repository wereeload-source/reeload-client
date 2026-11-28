"use client";
import { useQuery } from "@tanstack/react-query";
import { getReview } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useReview() {
  return useQuery({ queryKey: queryKeys.review.list(), queryFn: getReview });
}
