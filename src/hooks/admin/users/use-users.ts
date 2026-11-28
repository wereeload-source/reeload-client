"use client";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/lib/api/admin";
import { queryKeys } from "@/lib/api/queryKeys";

export function useUsers() {
  return useQuery({ queryKey: queryKeys.users.list(), queryFn: getUsers });
}
