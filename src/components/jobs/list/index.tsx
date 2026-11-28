"use client";
import { Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { FilterBar } from "@/components/shared/filter-bar";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { useJobs } from "@/hooks/jobs/list/use-jobs";
import { statusLabel } from "@/lib/format";
import { JOB_FILTERS } from "@/lib/jobs/filters";
import { choiceParam, textParam } from "@/lib/url-state";
import { JobsTable } from "./table";

/** All jobs; the status tabs and the search box live in the address, the API does the filtering. */
export function JobsScreen() {
  const me = useMe();
  const sp = useSearchParams();
  const status = choiceParam(sp.get("s"), JOB_FILTERS, "all");
  const q = textParam(sp.get("q"));
  const jobs = useJobs({ limit: 200, status: status === "all" ? undefined : status, q });
  const money = me.role === "admin" || me.role === "sales";

  return (
    <>
      <PageBar title="Clients" note={money ? undefined : "Prices are hidden for Operations."}>
        {money && (
          <LinkButton href="/jobs/new">
            <Plus aria-hidden className="size-4" /> New client
          </LinkButton>
        )}
      </PageBar>
      <FilterBar
        filters={JOB_FILTERS.map((f) => ({ id: f, label: f === "all" ? "All" : statusLabel(f) }))}
        current={status}
        q={q}
        placeholder="Client, phone, city or RL-1001"
      />
      <Loaded query={jobs}>{({ items, total }) => <JobsTable jobs={items} total={total} showMoney={money} />}</Loaded>
    </>
  );
}
