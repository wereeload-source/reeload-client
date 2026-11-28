"use client";
import { useQuery } from "@tanstack/react-query";
import { getPendingCheckins } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function usePendingCheckins() {
  return useQuery({ queryKey: queryKeys.review.checkins(), queryFn: getPendingCheckins });
}
