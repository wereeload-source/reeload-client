"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { type ClientInput, createClient, updateClient } from "@/lib/api/sales";

/** Adds a client, or updates the one with `clientId`. */
export function useSaveClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ clientId, input }: { clientId?: string; input: ClientInput }) =>
      clientId ? updateClient(clientId, input) : createClient(input),
    onSuccess: () => invalidate(queryClient, queryKeys.clients.all, queryKeys.jobs.all, queryKeys.contacts.all),
  });
}
