import type { Ledger, LedgerRow } from "@/lib/types";
import { ledgerFilters, ledgerParams, ledgerRows, selectedJobId } from "./ledger";

const row = (id: string, agreed: string | null) => ({ id, agreed_amount: agreed }) as unknown as LedgerRow;
const from = (values: Record<string, string>) => (key: string) => values[key] ?? null;

describe("ledger address", () => {
  it("reads search, owing and job", () => {
    expect(ledgerFilters(from({ q: "asha", owing: "1", job: "j2" }))).toEqual({ q: "asha", owing: true, job: "j2" });
    expect(ledgerFilters(from({}))).toEqual({ q: "", owing: false, job: null });
    expect(ledgerFilters(from({ owing: "yes" })).owing).toBe(false);
  });
  it("asks the API for outstanding jobs only when switched on, and leaves empty search out", () => {
    expect(ledgerParams({ q: "", owing: false })).toEqual({ limit: 500, q: undefined, outstanding: undefined });
    expect(ledgerParams({ q: "asha", owing: true })).toEqual({ limit: 500, q: "asha", outstanding: "true" });
  });
});

describe("ledger rows", () => {
  const rows = ledgerRows({ items: [row("a", "100"), row("b", null), row("c", "0")] } as unknown as Ledger);
  it("drops jobs with no agreed amount", () => {
    expect(rows.map((r) => r.id)).toEqual(["a", "c"]);
  });
  it("selects the picked job, or the first when it is not in the list", () => {
    expect(selectedJobId(rows, "c")).toBe("c");
    expect(selectedJobId(rows, "zzz")).toBe("a");
    expect(selectedJobId(rows, null)).toBe("a");
    expect(selectedJobId([], null)).toBeNull();
  });
});
