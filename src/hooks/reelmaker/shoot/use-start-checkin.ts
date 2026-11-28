"use client";
import { useMutation } from "@tanstack/react-query";
import { startCheckin } from "@/lib/api/shoots";

export function useStartCheckin() {
  return useMutation({
    mutationFn: startCheckin,
  });
}
