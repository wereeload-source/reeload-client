"use client";
import { Button } from "@heroui/react";
import { Clapperboard } from "lucide-react";
import { useState } from "react";
import { AssignDialog } from "@/components/ops/assign/assign-dialog";
import { Panel, Person } from "@/components/ui";
import { duration, phone, shortDate } from "@/lib/format";
import { nobodyNote } from "@/lib/jobs/release";
import { jobStatusText } from "@/lib/jobs/status";
import { type Job, liveAssignment } from "@/lib/types";

const nobody = (status: string) =>
  status === "draft" || status === "lead"
    ? "Not assigned yet. Operations assigns a reelmaker after the job is confirmed."
    : status === "confirmed"
      ? "Waiting in Operations' unassigned list. You'll get a notice when a reelmaker accepts."
      : "Nobody is booked yet.";

/** Who has the shoot. Operations and Admin can assign, or hand it to someone else until work starts. */
export function AssignmentCard({
  job,
  canAssign,
  onSite,
}: {
  job: Job;
  canAssign: boolean;
  /** The reelmaker has tapped Reached: their number is shown so Operations can ring. */
  onSite?: { phone?: string | null };
}) {
  const [open, setOpen] = useState(false);
  const live = liveAssignment(job);
  const may = canAssign && ["confirmed", "assigned", "accepted"].includes(job.status) && !onSite;
  const extra = (job.extra_time ?? []).reduce((sum, e) => sum + e.minutes, 0);
  const aside = !live
    ? canAssign
      ? job.status === "confirmed"
        ? "Needed"
        : undefined
      : "Read-only"
    : onSite
      ? "On site"
      : live.status === "pending"
        ? "Awaiting accept"
        : ["assigned", "accepted"].includes(job.status)
          ? `Accepted ${shortDate(live.responded_at)}`
          : jobStatusText(job.status);
  const booked = job.duration_minutes ?? 0;
  const spent = ["uploaded", "released", "paid", "delivered", "closed"].includes(job.status);

  return (
    <Panel title="Assignment" icon={Clapperboard} aside={aside}>
      {live ? (
        <Person
          name={live.full_name}
          sub={[
            live.kind === "full_time" ? "Full-time" : live.kind === "freelance" ? "Freelance" : null,
            onSite?.phone ? phone(onSite.phone) : spent ? `${duration(booked + extra)} spent` : `${duration(booked)} booked`,
          ]
            .filter(Boolean)
            .join(" · ")}
        />
      ) : (
        <p className="m-0 text-[13px] text-mute">{canAssign ? nobodyNote(job.last_release) : nobody(job.status)}</p>
      )}
      {may && (
        <>
          <Button variant={live ? "outline" : "primary"} fullWidth onPress={() => setOpen(true)}>
            {live ? "Reassign" : "Assign reelmaker"}
          </Button>
          <AssignDialog job={job} current={live} open={open} onOpenChange={setOpen} />
        </>
      )}
    </Panel>
  );
}
