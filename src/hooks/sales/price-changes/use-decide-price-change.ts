"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidate } from "@/lib/api/invalidate";
import { queryKeys } from "@/lib/api/queryKeys";
import { decidePriceChange } from "@/lib/api/sales";

export function useDecidePriceChange() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ changeId, approve }: { changeId: string; approve: boolean }) => decidePriceChange(changeId, approve),
    onSuccess: () =>
      invalidate(queryClient, queryKeys.priceChanges.all, queryKeys.dashboard.all, queryKeys.jobs.all, queryKeys.payments.all),
  });
}
