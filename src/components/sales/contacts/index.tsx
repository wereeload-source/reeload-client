"use client";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { FilterSelect } from "@/components/shared/filter-select";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { SalesCountsTable } from "@/components/shared/sales-counts-table";
import { SearchBox } from "@/components/shared/search-box";
import { Panel } from "@/components/ui";
import { useContacts } from "@/hooks/sales/contacts/use-contacts";
import { fullDate, istDate } from "@/lib/format";
import { CONTACT_RANGE_IDS, CONTACT_RANGES, contactDays } from "@/lib/sales/contact-range";
import { type ContactOutcome, OUTCOME_LABEL } from "@/lib/types";
import { choiceParam, textParam } from "@/lib/url-state";
import { AddConversation } from "./add-conversation";
import { CallStats } from "./call-stats";
import { CallsTable } from "./calls-table";

const OUTCOMES = ["all", ...(Object.keys(OUTCOME_LABEL) as ContactOutcome[])] as const;

/** The sales call log. Search, outcome and days live in the address; the API does the filtering. */
export function ContactsScreen() {
  const me = useMe();
  const sp = useSearchParams();
  const q = textParam(sp.get("q"));
  const outcome = choiceParam(sp.get("outcome"), OUTCOMES, "all");
  const range = choiceParam(sp.get("range"), CONTACT_RANGE_IDS, "today");
  const contacts = useContacts({ ...contactDays(range, istDate()), q: q || undefined, outcome: outcome === "all" ? undefined : outcome });
  const admin = me.role === "admin";

  return (
    <>
      <PageBar title="Contact log" subtitle={`Every client conversation you log · ${fullDate(new Date().toISOString())}`}>
        <AddConversation />
      </PageBar>
      <Loaded query={contacts}>
        {(data) => (
          <>
            <CallStats today={data.today} yesterday={data.yesterday} />
            {admin && data.counts.length > 1 && (
              <Panel title="By salesperson">
                <SalesCountsTable label="Calls by salesperson" counts={data.counts} followUps />
              </Panel>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <SearchBox placeholder="Search by client or phone" value={q} />
              <FilterSelect
                label="Outcome"
                param="outcome"
                value={outcome}
                options={OUTCOMES.map((o) => ({ id: o, label: o === "all" ? "All" : OUTCOME_LABEL[o] }))}
              />
              <FilterSelect label="Date" param="range" value={range} options={[...CONTACT_RANGES]} />
            </div>
            <CallsTable rows={data.items} showDay={range === "week" || range === "month"} showBy={admin} />
          </>
        )}
      </Loaded>
    </>
  );
}
