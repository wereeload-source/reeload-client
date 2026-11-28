import { Link } from "@heroui/react";
import { Chip, DetailCard, Facts } from "@/components/ui";
import type { CheckinInfo } from "@/lib/api/jobs";
import { hours, longDay, time, window_ } from "@/lib/format";
import { type Job, liveAssignment } from "@/lib/types";

function checkinText(c: NonNullable<CheckinInfo>) {
  const state = c.completed_at
    ? `Done at ${time(c.completed_at)}`
    : c.verified_at
      ? "Code verified, photos pending"
      : "Waiting for the code";
  return `${state}${c.method === "ops_release" ? " (released by Operations)" : ""}`;
}

/** When, where, who: the job's main facts, its brief and the consent line. */
export function ShootCard({ job, checkin }: { job: Job; checkin: CheckinInfo }) {
  const rm = liveAssignment(job);
  return (
    <DetailCard title="Shoot" aside={<span className="font-mono text-sm text-mute">{job.code}</span>}>
      <Facts
        items={[
          {
            label: "When",
            value: job.starts_at
              ? `${longDay(job.starts_at)} · ${window_(job.starts_at, job.duration_minutes)} (${hours(job.duration_minutes)})`
              : "Not set",
          },
          {
            label: "Where",
            value: (
              <>
                {job.address ? `${job.address}, ${job.city}` : job.city}
                {job.maps_url && (
                  <>
                    {" · "}
                    <Link href={job.maps_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-info">
                      Open map
                    </Link>
                  </>
                )}
              </>
            ),
          },
          {
            label: "Client",
            value: (
              <>
                {job.client_name} · <span className="font-mono">{job.client_phone}</span>
              </>
            ),
          },
          {
            label: "On-site contact",
            value: job.onsite_contact_name ? (
              <>
                {job.onsite_contact_name} · <span className="font-mono">{job.onsite_contact_phone}</span>
              </>
            ) : (
              "Not given"
            ),
          },
          {
            label: "Reelmaker",
            value: rm ? (
              <span className="flex flex-wrap items-center gap-2">
                {rm.full_name}{" "}
                <Chip tone={rm.status === "accepted" ? "ok" : "warn"}>{rm.status === "accepted" ? "Accepted" : "Awaiting accept"}</Chip>
              </span>
            ) : (
              <span className="font-semibold text-bad">Unassigned</span>
            ),
          },
          ...(checkin ? [{ label: "Check-in", value: checkinText(checkin) }] : []),
        ]}
      />
      {job.brief && (
        <div className="rounded-[10px] bg-sub px-3.5 py-3 text-sm leading-normal whitespace-pre-line">
          <strong>Brief.</strong> {job.brief}
        </div>
      )}
      <div className={`text-[13px] font-medium ${job.consent ? "text-ok" : "text-bad"}`}>
        {job.consent ? "Client has agreed to footage and location recording." : "Client consent is not recorded yet."}
      </div>
    </DetailCard>
  );
}
