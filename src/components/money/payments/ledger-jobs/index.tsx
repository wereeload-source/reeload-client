import { Card } from "@heroui/react";
import { Wallet } from "lucide-react";
import { JobPicker, LedgerSearch } from "@/components/money/payments/picker";
import { Empty } from "@/components/ui";
import { inr, num } from "@/lib/format";
import type { LedgerRow } from "@/lib/types";

/** The left column: search, "owing only" and the list of jobs to pick from. */
export function LedgerJobs({ rows, selectedId, q, owing }: { rows: LedgerRow[]; selectedId: string | null; q: string; owing: boolean }) {
  return (
    <>
      <LedgerSearch q={q} owing={owing} />
      <Card className="p-3">
        {rows.length ? (
          <JobPicker
            selected={selectedId}
            jobs={rows.map((r) => {
              const balance = num(r.balance);
              return { id: r.id, client: r.client_name, code: r.code, balance: inr(Math.max(balance, 0)), paid: balance <= 0 };
            })}
          />
        ) : (
          <Empty icon={Wallet}>No jobs with an agreed amount match.</Empty>
        )}
      </Card>
    </>
  );
}
