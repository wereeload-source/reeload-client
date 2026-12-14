"use client";
import { Card } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Callout, Chip, Column, Columns, StatusChip, Stepper } from "@/components/ui";
import { useSettings } from "@/hooks/admin/settings/use-settings";
import { useJob } from "@/hooks/jobs/detail/use-job";
import { useJobActivity } from "@/hooks/jobs/detail/use-job-activity";
import { useJobCheckin } from "@/hooks/jobs/detail/use-job-checkin";
import { useJobPayments } from "@/hooks/jobs/detail/use-job-payments";
import { useJobUploads } from "@/hooks/jobs/detail/use-job-uploads";
import { useShareLinks } from "@/hooks/jobs/detail/use-share-links";
import { usePriceChanges } from "@/hooks/sales/price-changes/use-price-changes";
import { fullDate, inr, num, stamp, timeRange } from "@/lib/format";
import { journey } from "@/lib/jobs/journey";
import { ActivityCard } from "./activity-card";
import { AssignmentCard } from "./assignment-card";
import { JobBanners } from "./banners";
import { CheckinCard } from "./checkin-card";
import { ClientCard } from "./client-card";
import { ConfirmCard } from "./confirm-card";
import { DeadlinesCard } from "./deadlines-card";
import { DownloadLinkCard } from "./download-link-card";
import { ExtraTimeCard } from "./extra-time-card";
import { ExtraTimeDecision } from "./extra-time-decision";
import { FilesCard } from "./files-card";
import { MoneyCard } from "./money-card";
import { RecordAdvance } from "./record-advance";
import { JobToolbar } from "./toolbar";

/** One job: /jobs/view?id=<job id>. Money, files and links load separately and only for the roles that may see them. */
export function JobDetailScreen() {
  const me = useMe();
  const jobId = useSearchParams().get("id") ?? "";
  const sales = me.role === "admin" || me.role === "sales";
  const staff = me.role === "admin" || me.role === "ops";

  const job = useJob(jobId);
  const activity = useJobActivity(jobId);
  const money = useJobPayments(jobId, sales);
  const changes = usePriceChanges({ job_id: jobId, status: "pending" }, sales && !!jobId);
  const uploads = useJobUploads(jobId, staff);
  const links = useShareLinks(jobId, staff);
  const checkin = useJobCheckin(jobId, staff);
  const settings = useSettings(staff);
  const setting = (key: string) => settings.data?.find((x) => x.key === key)?.value;
  const allowRaw = setting("share_include_raw") === true;
  useCrumb(job.data?.code);

  return (
    <Loaded query={job} notFound="This job does not exist, or you cannot open it.">
      {(j) => {
        const files = uploads.data ?? [];
        const complete = files.filter((u) => u.status === "complete");
        const hasFiles = complete.length > 0 || ["reached", "uploaded", "released", "paid", "delivered"].includes(j.status);
        const extra = j.extra_time ?? [];
        const undecided = sales ? extra.filter((e) => e.with_sales) : [];
        const summary = money.data?.summary;
        const current = num(summary?.agreed_amount) + num(summary?.approved_changes);
        const asked = changes.data ?? [];
        const pending = asked.reduce((sum, c) => sum + num(c.delta), 0);
        const draft = j.status === "draft" || j.status === "lead";
        const advanced = num(summary?.advance) > 0;
        const waiting = j.status === "accepted" && !!checkin.data && !checkin.data.verified_at;
        const onSite = staff && (waiting || j.status === "reached");
        const assignment = (
          <AssignmentCard job={j} canAssign={staff} onSite={onSite ? { phone: checkin.data?.reelmaker_phone } : undefined} />
        );
        const before = ["assigned", "accepted", "reached", "uploaded"].includes(j.status);
        const checkinCard = staff && checkin.data !== undefined && before && (
          <CheckinCard job={j} checkin={checkin.data} photos={complete.filter((u) => u.kind === "proof").length} />
        );
        const shootStarted =
          ["reached", "uploaded", "released"].includes(j.status) || (j.status === "accepted" && !!checkin.data?.verified_at);
        const shown = staff ? extra : extra.filter((e) => !e.with_sales);
        const extraCard = (shown.length > 0 || (staff && shootStarted && extra.length === 0)) && (
          <ExtraTimeCard rows={shown} addTo={staff && shootStarted ? j.id : undefined} />
        );
        const delivering = ["released", "paid", "delivered", "closed"].includes(j.status);
        return (
          <>
            <PageBar
              back={{ href: "/jobs", label: "Back to jobs" }}
              title={j.code}
              badge={
                <>
                  <StatusChip status={j.status} />
                  {asked.length > 0 && (
                    <Chip tone="warn" dot>
                      Pending approval
                    </Chip>
                  )}
                </>
              }
              subtitle={[
                j.client_name,
                j.starts_at ? fullDate(j.starts_at) : "No date yet",
                j.starts_at ? timeRange(j.starts_at, j.duration_minutes) : null,
                j.city,
              ]
                .filter(Boolean)
                .join(" · ")}
            >
              <JobToolbar
                job={j}
                role={me.role}
                price={summary ? { current, received: num(summary.received), pending: asked.length > 0 } : undefined}
              />
            </PageBar>

            {sales && draft && summary && !advanced && (
              <Callout tone="warn">
                <strong className="block">Advance required</strong>
                Record an advance to confirm this job. There are no exceptions.
              </Callout>
            )}
            <JobBanners
              job={j}
              staff={staff}
              checkin={checkin.data}
              hasLink={!!links.data?.length}
              advance={
                sales && draft && advanced
                  ? { amount: summary?.advance ?? 0, method: money.data?.payments.find((p) => p.is_advance)?.method }
                  : undefined
              }
            />
            {asked.length > 0 && (
              <Callout>
                <strong className="block">Price change pending admin approval</strong>
                {inr(current)} → {inr(current + pending)} · requested {stamp(asked[0].created_at)}. The balance updates once Admin approves.
              </Callout>
            )}

            {j.status === "cancelled" ? (
              <Callout tone="bad">This job was cancelled.</Callout>
            ) : (
              <Card className="px-4 py-4">
                <Stepper label="Job progress" steps={journey(j.status, j.created_at, activity.data?.reached ?? {})} />
              </Card>
            )}

            <Columns align="start">
              <Column size="main">
                {undecided.map((row) => (
                  <ExtraTimeDecision key={row.id} job={j} row={row} balance={summary ? num(summary.balance) : undefined} />
                ))}
                {staff && uploads.data && hasFiles && <FilesCard uploads={files} deadlines={j.deadlines} />}
                <ClientCard job={j} />
                {!staff && assignment}
                <ActivityCard items={activity.data?.items ?? []} />
              </Column>
              <Column size="side" as="aside" label="Booking">
                {waiting && checkinCard}
                {staff && !delivering && assignment}
                {!waiting && checkinCard}
                {money.data && (
                  <MoneyCard money={money.data} pending={pending}>
                    {draft && <RecordAdvance job={j} />}
                  </MoneyCard>
                )}
                {sales && money.data && <ConfirmCard job={j} advanced={advanced} />}
                {extraCard}
                {staff && delivering && links.data && (
                  <DownloadLinkCard
                    job={j}
                    links={links.data}
                    uploads={files}
                    days={Number(setting("share_link_days")) || undefined}
                    allowRaw={allowRaw}
                    admin={me.role === "admin"}
                  />
                )}
                {staff && delivering && assignment}
                {staff && ["reached", "uploaded"].includes(j.status) && j.deadlines && j.starts_at && (
                  <DeadlinesCard job={j} deadlines={j.deadlines} uploads={files} />
                )}
              </Column>
            </Columns>
          </>
        );
      }}
    </Loaded>
  );
}
