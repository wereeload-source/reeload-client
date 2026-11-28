"use client";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/queryKeys";
import { getPublicShare } from "@/lib/api/share";

/** The client's files for one download link (null until the token has been read from the address). */
export function usePublicShare(token: string | null) {
  return useQuery({
    queryKey: queryKeys.shares.detail(token ?? ""),
    queryFn: () => getPublicShare(token ?? ""),
    enabled: !!token,
    refetchOnWindowFocus: false,
  });
}
