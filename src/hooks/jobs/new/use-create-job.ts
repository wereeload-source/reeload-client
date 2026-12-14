"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { createJob } from "@/lib/api/jobs";
import { queryKeys } from "@/lib/api/queryKeys";

export function useCreateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createJob,
    onSuccess: () =>
      invalidate(queryClient, queryKeys.jobs.lists(), queryKeys.dashboard.all, queryKeys.clients.all, queryKeys.contacts.all),
  });
}
