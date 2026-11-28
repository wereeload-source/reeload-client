"use client";
import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/lib/api/notifications";
import { queryKeys } from "@/lib/api/queryKeys";

/** The latest notices, loaded only while the bell is open. */
export function useNotifications(enabled: boolean) {
  const params = { limit: 10 };
  return useQuery({ queryKey: queryKeys.notifications.list(params), queryFn: () => getNotifications(params), enabled });
}
