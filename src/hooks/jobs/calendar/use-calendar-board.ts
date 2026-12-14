"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCalendarBoard } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

/** Shoots, leave and reelmakers between two India dates (both included). */
export function useCalendarBoard(from: string, to: string) {
  const params = { from, to };
  return useQuery({
    queryKey: queryKeys.jobs.calendar(params),
    queryFn: () => getCalendarBoard(params),
    placeholderData: keepPreviousData,
  });
}
