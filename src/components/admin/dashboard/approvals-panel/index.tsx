"use client";
import { Loaded } from "@/components/shared/loaded";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { colSize, Empty, Note, Panel } from "@/components/ui";
import { useDashboardSummary } from "@/hooks/admin/dashboard/use-dashboard-summary";
import { usePriceChanges } from "@/hooks/sales/price-changes/use-price-changes";
import { inr, num } from "@/lib/format";
import { ApprovePriceChange } from "../approve-price-change";

const PENDING = { status: "pending" };

/** Price changes waiting for the admin, each with Approve / Reject. */
export function ApprovalsPanel() {
  const pending = usePriceChanges(PENDING);
  const extraTime = useDashboardSummary().data?.needs_attention.approvals.extra_time ?? 0;
  return (
    <Panel title="Needs your approval" className={colSize("third")}>
      <Loaded query={pending} skeleton={<PanelSkeleton />}>
        {(changes) =>
          changes.length ? (
            changes.map((p) => (
              <div key={p.id} className="flex flex-col gap-2.5 rounded-[10px] border border-line p-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-warn">Price change</div>
                  <div className="mt-0.5 text-sm">
                    {p.code} · {p.reason} · {num(p.delta) > 0 ? "+" : ""}
                    {inr(p.delta)} asked by {p.requested_by_name ?? "Sales"}
                  </div>
                </div>
                <ApprovePriceChange id={p.id} />
              </div>
            ))
          ) : (
            <Empty>Nothing waiting for you.</Empty>
          )
        }
      </Loaded>
      {extraTime > 0 && <Note className="text-xs">{extraTime} extra-time decisions are waiting in Review files.</Note>}
    </Panel>
  );
}
