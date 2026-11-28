"use client";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "@/lib/api/auth";
import { queryKeys } from "@/lib/api/queryKeys";

/** The signed-in person, read from the API (the sign-in cookie decides who). */
export function useCurrentUser() {
  return useQuery({ queryKey: queryKeys.auth.me(), queryFn: getMe, staleTime: 5 * 60_000 });
}
