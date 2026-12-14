"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { useCreateJob } from "@/hooks/jobs/new/use-create-job";
import { useClient } from "@/hooks/sales/clients/use-client";
import { formatErrorMessage } from "@/lib/errors";
import { parseNewJob } from "@/lib/jobs/form";
import { jobHref } from "@/lib/links";
import type { Client } from "@/lib/types";
import { JobForm } from "../form";
import { fromClient } from "../form/client-fields";
import { EMPTY_JOB } from "../form/values";

/** Sales: a new job, saved as a draft. /jobs/new?client=<id> starts it from that client. */
export function NewJobScreen() {
  const clientId = useSearchParams().get("client") ?? "";
  const client = useClient(clientId);
  useCrumb("Create job");

  return (
    <>
      <PageBar
        back={{ href: "/jobs", label: "Back to jobs" }}
        title="Create job"
        subtitle="The job is saved as a Draft. Record an advance to confirm it."
      />
      {clientId ? <Loaded query={client}>{(c) => <Create client={c} />}</Loaded> : <Create />}
    </>
  );
}

function Create({ client }: { client?: Client }) {
  const router = useRouter();
  const create = useCreateJob();
  const [failed, setFailed] = useState<string | null>(null);

  return (
    <JobForm
      initial={{ ...EMPTY_JOB, ...(client ? fromClient(client) : {}) }}
      pending={create.isPending}
      failed={failed}
      cancelHref="/jobs"
      onSave={(form) => {
        const parsed = parseNewJob(form);
        if (!parsed.body) return parsed.errors;
        setFailed(null);
        create.mutate(parsed.body, {
          onSuccess: (job) => router.push(jobHref(job.id)),
          onError: (e) => setFailed(formatErrorMessage(e)),
        });
      }}
    />
  );
}
