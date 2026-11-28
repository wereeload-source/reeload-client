"use client";
import { Link } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Column, Columns, StatusChip } from "@/components/ui";
import { useSettings } from "@/hooks/admin/settings/use-settings";
import { useJob } from "@/hooks/jobs/detail/use-job";
import { useJobCheckin } from "@/hooks/jobs/detail/use-job-checkin";
import { useJobPayments } from "@/hooks/jobs/detail/use-job-payments";
import { useJobUploads } from "@/hooks/jobs/detail/use-job-uploads";
import { useShareLinks } from "@/hooks/jobs/detail/use-share-links";
import { finishedFiles } from "@/lib/jobs/files";
import { FilesPanel } from "./files-panel";
import { MoneyCard } from "./money-card";
import { ShareLinksPanel } from "./share-links-panel";
import { ShootCard } from "./shoot-card";
import { JobToolbar } from "./toolbar";

/** One job: /jobs/view?id=<job id>. Money, files and links load separately and only for the roles that may see them. */
export function JobDetailScreen() {
  const me = useMe();
  const jobId = useSearchParams().get("id") ?? "";
  const sales = me.role === "admin" || me.role === "sales";
  const staff = me.role === "admin" || me.role === "ops";

  const job = useJob(jobId);
  const money = useJobPayments(jobId, sales);
  const uploads = useJobUploads(jobId, staff);
  const links = useShareLinks(jobId, staff);
  const checkin = useJobCheckin(jobId, staff);
  const settings = useSettings(staff);
  const allowRaw = settings.data?.find((x) => x.key === "share_include_raw")?.value === true;

  return (
    <Loaded query={job} notFound="This job does not exist, or you cannot open it.">
      {(j) => (
        <>
          <PageBar
            eyebrow={
              <Link href="/jobs" className="text-[13px] font-medium text-mute no-underline hover:text-ink">
                Clients / {j.code}
              </Link>
            }
            title={j.client_name}
          >
            <StatusChip status={j.status} />
          </PageBar>

          <JobToolbar job={j} role={me.role} checkin={checkin.data} allowRaw={allowRaw} />

          <Columns align="start">
            <Column size="main">
              <ShootCard job={j} checkin={checkin.data ?? null} />
              {uploads.data && <FilesPanel files={finishedFiles(uploads.data)} />}
              {links.data && links.data.length > 0 && <ShareLinksPanel links={links.data} />}
            </Column>
            {money.data && (
              <Column size="side" as="aside" label="Money">
                <MoneyCard money={money.data} />
              </Column>
            )}
          </Columns>
        </>
      )}
    </Loaded>
  );
}
