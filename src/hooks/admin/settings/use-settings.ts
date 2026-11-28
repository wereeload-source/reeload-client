"use client";
import { useQuery } from "@tanstack/react-query";
import { getSettings } from "@/lib/api/admin";
import { queryKeys } from "@/lib/api/queryKeys";

export function useSettings(enabled = true) {
  return useQuery({ queryKey: queryKeys.settings.list(), queryFn: getSettings, enabled });
}
