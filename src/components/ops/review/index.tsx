"use client";
import { useMe } from "@/components/auth/session-gate";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { PanelSkeleton } from "@/components/shared/page-skeleton";
import { usePendingCheckins } from "@/hooks/ops/review/use-pending-checkins";
import { usePendingExtraTime } from "@/hooks/ops/review/use-pending-extra-time";
import { useReview } from "@/hooks/ops/review/use-review";
import { CheckinsPanel } from "./checkins-panel";
import { ExtraTimePanel } from "./extra-time-panel";
import { WorkPanel } from "./work-panel";

export function ReviewScreen() {
  const me = useMe();
  const work = useReview();
  const checkins = usePendingCheckins();
  const extra = usePendingExtraTime();
  return (
    <>
      <PageBar title="Review files" note="Raw files are due 2 hours after the shoot, edited reels the next day." />
      {checkins.data && checkins.data.length > 0 && <CheckinsPanel checkins={checkins.data} />}
      <Loaded query={work} skeleton={<PanelSkeleton height="h-64" />}>
        {(rows) => <WorkPanel rows={rows} />}
      </Loaded>
      {extra.data && extra.data.length > 0 && <ExtraTimePanel rows={extra.data} canDecide={me.role === "admin"} />}
    </>
  );
}
