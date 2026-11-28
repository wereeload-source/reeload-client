"use client";
import { ActionButton } from "@/components/shared/action-button";
import { useDecidePriceChange } from "@/hooks/sales/price-changes/use-decide-price-change";

/** Approve (dark) and Reject (outline), as on the dashboard mockup. */
export function ApprovePriceChange({ id }: { id: string }) {
  const decide = useDecidePriceChange();
  return (
    <div className="flex gap-2">
      <ActionButton
        variant="primary"
        size="md"
        className="flex-1 bg-ink"
        run={() => decide.mutateAsync({ changeId: id, approve: true })}
        success="Approved"
      >
        Approve
      </ActionButton>
      <ActionButton
        variant="outline"
        size="md"
        className="flex-1"
        run={() => decide.mutateAsync({ changeId: id, approve: false })}
        success="Rejected"
        confirm="Reject this price change?"
      >
        Reject
      </ActionButton>
    </div>
  );
}
