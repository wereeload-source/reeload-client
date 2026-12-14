import { Check } from "lucide-react";
import { ApproveCheckin } from "@/components/jobs/detail/actions";
import { Chip, Details, Panel } from "@/components/ui";
import type { CheckinInfo } from "@/lib/api/jobs";
import { clock, dateClock, shortDate } from "@/lib/format";
import type { Job } from "@/lib/types";

const WAIT_MS = 5 * 60_000;

const mono = (text: string) => <span className="font-mono">{text}</span>;

/** The arrival check: the client's WhatsApp code and two live photos. */
export function CheckinCard({ job, checkin, photos }: { job: Job; checkin: CheckinInfo; photos: number }) {
  const verified = !!checkin?.verified_at;
  const waiting = !!checkin && !verified && job.status === "accepted";
  const left = checkin?.release_in_seconds ?? 0;
  const ready = waiting && left <= 0;
  const passes = checkin ? new Date(Date.parse(checkin.requested_at) + WAIT_MS).toISOString() : null;

  return (
    <Panel
      title="Check-in"
      icon={Check}
      className={waiting ? "border border-warn" : ""}
      aside={
        verified ? (
          <Chip tone="ok" dot>
            Verified
          </Chip>
        ) : waiting ? (
          <Chip tone="warn" dot>
            {ready ? "Needs approval" : "Waiting for code"}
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
      ) : verified ? (
        <Details
          items={[
            { label: "Method", value: checkin.method === "ops_release" ? "Approved by Operations" : "WhatsApp code" },
            { label: "Time (server)", value: dateClock(checkin.verified_at) },
            { label: "Live photos", value: `${photos} of 2` },
          ]}
        />
      ) : (
        <Details
          items={[
            { label: "Code sent", value: mono(clock(checkin.requested_at)) },
            !!checkin.otp_sends && { label: "Sends used", value: mono(`${checkin.otp_sends} of ${checkin.max_sends ?? 3}`) },
            !!checkin.otp_expires_at && { label: "Code valid until", value: mono(clock(checkin.otp_expires_at)) },
            { label: "5-minute wait", value: mono(`${ready ? "Passed at" : "Ends at"} ${clock(passes)}`) },
          ]}
        />
      )}
      {waiting && <ApproveCheckin jobId={job.id} name={checkin.reelmaker} waitSeconds={left} />}
    </Panel>
  );
}
