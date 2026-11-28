"use client";
import { useQuery } from "@tanstack/react-query";
import { listJobs } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";
import { istDate } from "@/lib/format";
import { todaysShoots } from "@/lib/jobs/shoots";

/** Today's shoots in India time, earliest first. */
export function useTodaysJobs() {
  const today = istDate();
  const params = {
    from: today + "T00:00:00+05:30",
    to: istDate(new Date(Date.now() + 86_400_000)) + "T00:00:00+05:30",
    limit: 50,
  };
  return useQuery({ queryKey: queryKeys.jobs.list(params), queryFn: () => listJobs(params), select: (page) => todaysShoots(page.items) });
}
