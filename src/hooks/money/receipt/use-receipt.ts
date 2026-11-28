"use client";
import { useQuery } from "@tanstack/react-query";
import { getReceipt } from "@/lib/api/money";
import { queryKeys } from "@/lib/api/queryKeys";
import { UUID } from "@/lib/links";

export function useReceipt(paymentId: string) {
  return useQuery({ queryKey: queryKeys.payments.receipt(paymentId), queryFn: () => getReceipt(paymentId), enabled: UUID.test(paymentId) });
}
