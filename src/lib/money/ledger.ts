import type { Params } from "@/lib/api/helpers";
import type { Ledger, LedgerRow } from "@/lib/types";
import { choiceParam, textParam } from "@/lib/url-state";

export type LedgerFilters = { q: string; owing: boolean; job: string | null };

/** The ledger's search, "owes money" switch and picked job, as they are written in the address. */
export function ledgerFilters(get: (key: string) => string | null): LedgerFilters {
  return { q: textParam(get("q")), owing: choiceParam(get("owing"), ["1"], "" as "1") === "1", job: get("job") };
}

/** What the API is asked for. The same query serves the list and the CSV export. */
export const ledgerParams = ({ q, owing }: Pick<LedgerFilters, "q" | "owing">): Params => ({
  limit: 500,
  q: q || undefined,
  outstanding: owing ? "true" : undefined,
});

/** Jobs that have an agreed amount (a lead with no price has no ledger yet). */
export const ledgerRows = (ledger: Ledger): LedgerRow[] => ledger.items.filter((r) => r.agreed_amount !== null);

/** The picked job if it is in the list, otherwise the first one. */
export const selectedJobId = (rows: LedgerRow[], job: string | null): string | null =>
  rows.find((r) => r.id === job)?.id ?? rows[0]?.id ?? null;
