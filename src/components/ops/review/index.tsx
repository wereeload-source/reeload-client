"use client";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { QuickViews } from "@/components/shared/quick-views";
import { usePendingCheckins } from "@/hooks/ops/review/use-pending-checkins";
import { usePendingExtraTime } from "@/hooks/ops/review/use-pending-extra-time";
import { useReview } from "@/hooks/ops/review/use-review";
import { choiceParam } from "@/lib/url-state";
import { CheckinsPanel } from "./checkins-panel";
import { ExtraTimePanel } from "./extra-time-panel";
import { ReviewTable, type ReviewView } from "./queue-table";

const VIEWS: { id: ReviewView; label: string }[] = [
  { id: "ready", label: "Ready for review" },
  { id: "overdue", label: "Overdue uploads" },
  { id: "released", label: "Released" },
];

/** Uploads to check, late uploads and released work. */
export function ReviewScreen() {
  const me = useMe();
  const view = choiceParam(
    useSearchParams().get("view"),
    VIEWS.map((v) => v.id),
    "ready",
  );
  const review = useReview({ view });
  const checkins = usePendingCheckins();
  const extra = usePendingExtraTime();
  const counts = review.data?.counts;
  useCrumb(VIEWS.find((v) => v.id === view)?.label);

  return (
    <>
      <PageBar
        title="Files and review"
        subtitle={
          counts
            ? `${counts.ready} ${counts.ready === 1 ? "job has" : "jobs have"} files waiting for your review`
            : "Uploads waiting for a check"
        }
      />
      <QuickViews label="File views" current={view} views={VIEWS.map((v) => ({ ...v, count: counts?.[v.id] }))} />
      <Loaded query={review}>{({ items }) => <ReviewTable rows={items} view={view} />}</Loaded>
      {checkins.data && checkins.data.length > 0 && <CheckinsPanel checkins={checkins.data} />}
      {me.role === "admin" && extra.data && extra.data.length > 0 && <ExtraTimePanel rows={extra.data} canDecide />}
    </>
  );
}
