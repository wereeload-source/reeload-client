"use client";
import type { CheckinInfo } from "@/lib/api/jobs";
import type { Job, Role } from "@/lib/types";
import {
  AddExtraTime,
  ConfirmJob,
  CreateShareLink,
  RecordAdvance,
  ReleaseCheckin,
  ReleaseWork,
  RequestPriceChange,
  Reschedule,
  SendBack,
} from "../actions";

/** The buttons this role may use on a job in its current status. Renders nothing when there are none. */
export function JobToolbar({
  job,
  role,
  checkin,
  allowRaw,
}: {
  job: Job;
  role: Role;
  checkin: CheckinInfo | undefined;
  allowRaw: boolean;
}) {
  const sales = role === "admin" || role === "sales";
  const staff = role === "admin" || role === "ops";
  const id = job.id;
  const s = job.status;
  const canLink = staff && (["paid", "delivered"].includes(s) || (role === "admin" && s === "released"));

  const actions = [
    sales && ["lead", "draft"].includes(s) && <RecordAdvance key="adv" jobId={id} />,
    sales && ["lead", "draft"].includes(s) && <ConfirmJob key="confirm" jobId={id} />,
    (sales || staff) && ["draft", "confirmed", "assigned", "accepted"].includes(s) && <Reschedule key="move" jobId={id} />,
    sales && !["cancelled", "closed"].includes(s) && <RequestPriceChange key="price" jobId={id} />,
    staff && s === "uploaded" && <ReleaseWork key="release" jobId={id} />,
    staff && s === "uploaded" && <SendBack key="back" jobId={id} />,
    staff && ["accepted", "reached", "uploaded", "released"].includes(s) && <AddExtraTime key="extra" jobId={id} />,
    staff && checkin && !checkin.verified_at && s === "accepted" && (
      <ReleaseCheckin key="checkin" jobId={id} waitSeconds={checkin.release_in_seconds ?? 0} />
    ),
    canLink && <CreateShareLink key="link" jobId={id} allowRaw={allowRaw} />,
  ].filter(Boolean);

  if (!actions.length) return null;
  return (
    <div role="toolbar" aria-label="Job actions" className="flex flex-wrap gap-2">
      {actions}
    </div>
  );
}
