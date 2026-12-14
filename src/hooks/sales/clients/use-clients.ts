"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { queryKeys } from "@/lib/api/queryKeys";
import { getClients } from "@/lib/api/sales";

export function useClients(params: Params, enabled = true) {
  return useQuery({
    queryKey: queryKeys.clients.list(params),
    queryFn: () => getClients(params),
    placeholderData: keepPreviousData,
    enabled,
  });
}
