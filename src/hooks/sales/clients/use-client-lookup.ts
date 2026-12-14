"use client";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/queryKeys";
import { lookupClient } from "@/lib/api/sales";

/** The client who already uses this number. Nothing is asked until the number is complete. */
export function useClientLookup(phone: string) {
  return useQuery({
    queryKey: queryKeys.clients.lookup(phone),
    queryFn: () => lookupClient(phone),
    enabled: phone.length === 10,
  });
}
