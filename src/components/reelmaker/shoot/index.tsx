"use client";
import { Card } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import { MHeader, MMain } from "@/components/reelmaker/header";
import { DropOut, Respond } from "@/components/reelmaker/home/respond";
import { Loaded } from "@/components/shared/loaded";
import { useJobUploads } from "@/hooks/jobs/detail/use-job-uploads";
import { useMyCheckin } from "@/hooks/reelmaker/shoot/use-my-checkin";
import { useMyShoot } from "@/hooks/reelmaker/shoot/use-my-shoot";
import { isToday, longDay, window_ } from "@/lib/format";
import { STAGE } from "@/lib/reelmaker/shoots";
import { ShootFlow } from "./flow";

/** One shoot for the reelmaker: /m/shoot?id=<job id>. A request shows accept / decline; an accepted shoot shows the check-in flow. */
export function ShootScreen() {
  const jobId = useSearchParams().get("id") ?? "";
  const shoot = useMyShoot(jobId);
  const accepted = shoot.data?.assignment_status === "accepted";
  const checkin = useMyCheckin(jobId, accepted);
  const uploads = useJobUploads(jobId, accepted);

  return (
    <Loaded query={shoot} notFound="This shoot is not yours, or it no longer exists." skeleton={<MHeader title="Shoot" back="/m" />}>
      {(s) => {
        const mapHref = s.maps_url ?? (s.address ? `https://maps.google.com/?q=${encodeURIComponent(`${s.address}, ${s.city}`)}` : null);
        const when = `${isToday(s.starts_at) ? "Today" : longDay(s.starts_at)} · ${window_(s.starts_at, s.duration_minutes)}`;
        const place = s.address ? `${s.address}, ${s.city}` : s.city;

        if (!accepted) {
          return (
            <>
              <MHeader title={s.client_name} subtitle="New request" back="/m" />
              <MMain>
                <Card className="gap-3 p-4">
                  <div className="font-mono text-[13px]">{when}</div>
                  <div className="text-sm text-mute2">{place}</div>
                  {s.brief && (
                    <div className="rounded-[10px] bg-sub p-3 text-sm">
                      <strong>Brief.</strong> {s.brief}
                    </div>
                  )}
                  {s.assignment_status === "pending" ? (
                    <Respond jobId={jobId} />
                  ) : (
                    <p className="m-0 text-sm text-mute">This shoot is no longer yours.</p>
                  )}
                </Card>
              </MMain>
            </>
          );
        }

        return (
          <Loaded query={checkin} skeleton={<MHeader title={s.client_name} back="/m" />}>
            {(c) => (
              <ShootFlow
                jobId={jobId}
                shoot={{
                  client: s.client_name,
                  code: s.code,
                  when,
                  address: place,
                  mapHref,
                  contactName: s.onsite_contact_name,
                  contactPhone: s.onsite_contact_phone,
                  brief: s.brief,
                }}
                stage={STAGE[c.step]}
                sendsLeft={c.sends_left}
                resendIn={c.resend_in_seconds}
                files={uploads.data ?? []}
                dropOut={c.step === "not_started" ? <DropOut jobId={jobId} /> : undefined}
              />
            )}
          </Loaded>
        );
      }}
    </Loaded>
  );
}
