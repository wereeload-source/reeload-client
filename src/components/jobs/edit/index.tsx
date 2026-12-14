"use client";
import { toast } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Callout } from "@/components/ui";
import { useJob } from "@/hooks/jobs/detail/use-job";
import { useUpdateJob } from "@/hooks/jobs/edit/use-update-job";
import { formatErrorMessage } from "@/lib/errors";
import { endOf, num } from "@/lib/format";
import { parseJobEdit } from "@/lib/jobs/form";
import { jobHref } from "@/lib/links";
import { mobileDigits } from "@/lib/sales/phone";
import type { Job } from "@/lib/types";
import { JobForm } from "../form";
import { EMPTY_JOB, type JobValues } from "../form/values";

const istHhmm = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
const istDay = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

function valuesOf(j: Job): JobValues {
  return {
    ...EMPTY_JOB,
    client: j.client_name,
    city: j.city,
    area: j.area ?? "",
    date: j.starts_at ? istDay(j.starts_at) : "",
    start: j.starts_at ? istHhmm(j.starts_at) : "",
    end: j.starts_at && j.duration_minutes ? istHhmm(endOf(j.starts_at, j.duration_minutes)) : "",
    address: j.address ?? "",
    maps_url: j.maps_url ?? "",
    onsite_name: j.onsite_contact_name ?? "",
    onsite_phone: mobileDigits(j.onsite_contact_phone ?? ""),
    brief: j.brief ?? "",
    amount: j.agreed_amount ? String(num(j.agreed_amount)) : "",
  };
}

/** A draft's details: /jobs/edit?id=<id>. A confirmed job is changed with Reschedule or a price change. */
export function EditJobScreen() {
  const id = useSearchParams().get("id") ?? "";
  const job = useJob(id);
  useCrumb(job.data ? `Edit ${job.data.code}` : null);

  return (
    <Loaded query={job} notFound="This job does not exist.">
      {(j) => (
        <>
          <PageBar back={{ href: jobHref(j.id), label: "Back to the job" }} title={`Edit ${j.code}`} subtitle={j.client_name} />
          {j.status === "draft" || j.status === "lead" ? (
            <Edit job={j} />
          ) : (
            <Callout tone="warn">This job is confirmed. Use Reschedule or Request price change on the job.</Callout>
          )}
        </>
      )}
    </Loaded>
  );
}

function Edit({ job }: { job: Job }) {
  const router = useRouter();
  const update = useUpdateJob();
  const [failed, setFailed] = useState<string | null>(null);

  return (
    <JobForm
      initial={valuesOf(job)}
      editing={{ code: job.code, client: job.client_name }}
      consented={job.consent}
      pending={update.isPending}
      failed={failed}
      cancelHref={jobHref(job.id)}
      onSave={(form) => {
        const parsed = parseJobEdit(form);
        if (!parsed.job) return parsed.errors;
        setFailed(null);
        update.mutate(
          { jobId: job.id, job: parsed.job, amount: parsed.amount === num(job.agreed_amount) ? undefined : parsed.amount },
          {
            onSuccess: () => {
              toast.success("Job saved");
              router.push(jobHref(job.id));
            },
            onError: (e) => setFailed(formatErrorMessage(e)),
          },
        );
      }}
    />
  );
}
