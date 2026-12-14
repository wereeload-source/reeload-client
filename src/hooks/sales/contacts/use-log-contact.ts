"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { logContact } from "@/lib/api/sales";

export function useLogContact() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logContact,
    onSuccess: () =>
      invalidate(queryClient, queryKeys.contacts.all, queryKeys.dashboard.all, queryKeys.clients.all, queryKeys.jobs.counts()),
  });
}
