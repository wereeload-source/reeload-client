"use client";
import { useMutation } from "@tanstack/react-query";
import { getDownloadUrl } from "@/lib/api/uploads";

/** Asks the API for a short-lived link to one finished file and opens it in a new tab. */
export function useOpenDownload() {
  return useMutation({
    mutationFn: getDownloadUrl,
    onSuccess: ({ url }) => {
      window.open(url, "_blank", "noopener,noreferrer");
    },
  });
}
