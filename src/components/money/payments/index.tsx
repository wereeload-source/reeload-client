"use client";
import { FileDown } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { ActionButton } from "@/components/shared/action-button";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { Column, Columns } from "@/components/ui";
import { useDownloadLedgerCsv } from "@/hooks/money/payments/use-download-ledger-csv";
import { useLedger } from "@/hooks/money/payments/use-ledger";
import { useLedgerJob } from "@/hooks/money/payments/use-ledger-job";
import { num } from "@/lib/format";
import { ledgerFilters, ledgerParams, ledgerRows, selectedJobId } from "@/lib/money/ledger";
import { LedgerDetail } from "./ledger-detail";
import { LedgerJobs } from "./ledger-jobs";
import { RecordPayment } from "./record";

/** The payment ledger: jobs on the left, the picked job's money and payments on the right. */
export function PaymentsScreen() {
  const me = useMe();
  const sp = useSearchParams();
  const filters = ledgerFilters((key) => sp.get(key));
  const params = ledgerParams(filters);
  const ledger = useLedger(params);
  const rows = ledger.data ? ledgerRows(ledger.data) : [];
  const selectedId = ledger.data ? selectedJobId(rows, filters.job) : null;
  const detail = useLedgerJob(selectedId);
  const exportCsv = useDownloadLedgerCsv();
  const canRecord = me.role === "accounts" || me.role === "admin";

  return (
    <>
      <PageBar title="Payment ledger" note="UPI, bank transfer or cash. No online gateway.">
        {canRecord && (
          <ActionButton icon={FileDown} variant="outline" run={() => exportCsv.mutateAsync(params)}>
            Export CSV
          </ActionButton>
        )}
      </PageBar>

      <Loaded query={ledger}>
        {() => (
          <Columns align="start">
            <Column size="side" label="Jobs">
              <LedgerJobs rows={rows} selectedId={selectedId} q={filters.q} owing={filters.owing} />
            </Column>
            {selectedId && (
              <Column size="main" label="Ledger">
                <Loaded query={detail} skeleton={<PanelSkeleton height="h-64" />}>
                  {(d) => (
                    <>
                      <LedgerDetail detail={d} />
                      {canRecord && (
                        <RecordPayment
                          jobId={d.summary.id}
                          balance={Math.max(num(d.summary.balance), 0)}
                          owed={num(d.summary.agreed_amount) + num(d.summary.approved_changes)}
                          canPay={!["lead", "draft", "cancelled"].includes(d.summary.status)}
                        />
                      )}
                    </>
                  )}
                </Loaded>
              </Column>
            )}
          </Columns>
        )}
      </Loaded>
    </>
  );
}
