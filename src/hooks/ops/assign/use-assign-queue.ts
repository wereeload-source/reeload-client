"use client";
import { useQuery } from "@tanstack/react-query";
import { getAssignQueue } from "@/lib/api/ops";
import { queryKeys } from "@/lib/api/queryKeys";

export function useAssignQueue() {
  return useQuery({ queryKey: queryKeys.assign.queue(), queryFn: getAssignQueue });
}
