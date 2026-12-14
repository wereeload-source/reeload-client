import { Callout } from "@/components/ui";
import type { CheckinInfo } from "@/lib/api/jobs";
import { inr, num } from "@/lib/format";
import { releaseBanner } from "@/lib/jobs/release";
import { type Job, liveAssignment } from "@/lib/types";

const METHOD: Record<string, string> = { upi: "UPI", bank_transfer: "bank transfer", cash: "cash" };

type Props = {
  job: Job;
  /** Operations and Admin: what needs doing on the shoot. */
  staff: boolean;
  checkin?: CheckinInfo;
  hasLink: boolean;
  /** The advance on a job still in draft, for Sales. */
  advance?: { amount: number | string; method?: string };
};

/** The one-line "what now" above the job's progress. */
export function JobBanners({ job, staff, checkin, hasLink, advance }: Props) {
  const waiting = staff && job.status === "accepted" && !!checkin && !checkin.verified_at;
  const minutes = Math.ceil((checkin?.release_in_seconds ?? 0) / 60);
  const released = staff && job.status === "confirmed" && !liveAssignment(job) && job.last_release;
  const why = released ? releaseBanner(released) : null;

  return (
    <>
      {advance && num(advance.amount) > 0 && (
        <Callout tone="ok">
          <strong className="block">Advance recorded</strong>
          {inr(num(advance.amount))}
          {advance.method ? ` by ${METHOD[advance.method] ?? advance.method}` : ""}. You can confirm the job now.
        </Callout>
      )}
      {why && <Callout tone="warn">{why}</Callout>}
      {waiting && (
        <Callout tone="warn">
          {checkin.reelmaker ?? liveAssignment(job)?.full_name} is on site and the client has not answered the WhatsApp code. You can
          approve the check-in {minutes > 0 ? `in ${minutes} min ` : ""}with a written reason.
        </Callout>
      )}
      {staff && job.status === "released" && (
        <Callout tone="ok">Work released. The download link unlocks when Accounts marks this job Paid.</Callout>
      )}
      {staff && job.status === "paid" && !hasLink && (
        <Callout tone="ok">Paid. You can now create the download link and send it to the client.</Callout>
      )}
    </>
  );
}
