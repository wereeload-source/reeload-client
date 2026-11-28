"use client";
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/lib/api/admin";
import { queryKeys } from "@/lib/api/queryKeys";

export function useDashboardSummary() {
  return useQuery({ queryKey: queryKeys.dashboard.overview(), queryFn: getDashboard });
}
