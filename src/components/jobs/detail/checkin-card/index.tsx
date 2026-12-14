import { Check } from "lucide-react";
import { ReleaseCheckin } from "@/components/jobs/detail/actions";
import { Chip, Details, Panel } from "@/components/ui";
import type { CheckinInfo } from "@/lib/api/jobs";
import { dateClock, shortDate } from "@/lib/format";
import type { Job } from "@/lib/types";

/** The arrival check: the client's WhatsApp code and two live photos. */
export function CheckinCard({ job, checkin, photos }: { job: Job; checkin: CheckinInfo; photos: number }) {
  const verified = !!checkin?.verified_at;
  const waiting = !!checkin && !verified;
  return (
    <Panel
      title="Check-in"
      icon={Check}
      aside={
        verified ? (
          <Chip tone="ok" dot>
            Verified
          </Chip>
        ) : waiting ? (
          <Chip tone="warn" dot>
            Waiting for code
          </Chip>
        ) : (
          shortDate(job.starts_at)
        )
      }
    >
      {!checkin ? (
        <p className="m-0 text-[13px] leading-5 text-mute2">
          Opens on the shoot day. The reelmaker taps Reached, enters the client’s WhatsApp code and takes two live photos.
        </p>
      ) : (
        <Details
          items={[
            verified && { label: "Method", value: checkin.method === "ops_release" ? "Approved by Operations" : "WhatsApp code" },
            {
              label: verified ? "Time (server)" : "Asked at",
              value: dateClock(checkin.verified_at ?? checkin.requested_at),
            },
            verified && { label: "Live photos", value: `${photos} of 2` },
          ]}
        />
      )}
      {waiting && job.status === "accepted" && <ReleaseCheckin jobId={job.id} waitSeconds={checkin.release_in_seconds ?? 0} />}
    </Panel>
  );
}
