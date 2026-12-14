"use client";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/queryKeys";
import { getClient } from "@/lib/api/sales";

export function useClient(clientId: string) {
  return useQuery({ queryKey: queryKeys.clients.detail(clientId), queryFn: () => getClient(clientId), enabled: !!clientId });
}
