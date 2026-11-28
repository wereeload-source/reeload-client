"use client";
import { toast } from "@heroui/react";
import { useCallback } from "react";
import { formatErrorMessage } from "@/lib/errors";

/** Returns a function that shows any failure as a toast, using the shared error message. */
export function useErrorToast() {
  return useCallback((error: unknown) => {
    toast.danger(formatErrorMessage(error));
  }, []);
}
