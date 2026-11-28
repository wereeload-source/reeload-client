"use client";
import { useMutation } from "@tanstack/react-query";
import type { Params } from "@/lib/api/helpers";
import { getLedgerCsv } from "@/lib/api/money";

/** Fetches the ledger CSV with the sign-in cookies and saves it as a file. */
export function useDownloadLedgerCsv() {
  return useMutation({
    mutationFn: async (params: Params) => {
      const { blob, filename } = await getLedgerCsv(params);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename ?? "reeload-ledger.csv";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    },
  });
}
