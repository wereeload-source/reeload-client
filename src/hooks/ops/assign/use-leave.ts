"use client";
import { useQuery } from "@tanstack/react-query";
import { getLeave } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useLeave() {
  return useQuery({ queryKey: queryKeys.assign.leave(), queryFn: getLeave });
}
