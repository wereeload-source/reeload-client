"use client";
import { useQuery } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { queryKeys } from "@/lib/api/queryKeys";
import { getContacts } from "@/lib/api/sales";

export function useContacts(params: Params) {
  return useQuery({ queryKey: queryKeys.contacts.list(params), queryFn: () => getContacts(params) });
}
