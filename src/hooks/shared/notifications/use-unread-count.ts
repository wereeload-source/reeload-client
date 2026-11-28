"use client";
import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/lib/api/notifications";
import { queryKeys } from "@/lib/api/queryKeys";

export function useUnreadCount() {
  return useQuery({
    queryKey: queryKeys.notifications.unread(),
    queryFn: () => getNotifications({ unread: true, limit: 1 }),
    select: (notices) => notices.unread,
  });
}
