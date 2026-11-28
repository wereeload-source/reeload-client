"use client";
import { useSearchParams } from "next/navigation";
import { useMe } from "@/components/auth/session-gate";
import { DateJump } from "@/components/shared/date-jump";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { SalesCountsTable } from "@/components/shared/sales-counts-table";
import { Panel } from "@/components/ui";
import { useContacts } from "@/hooks/sales/contacts/use-contacts";
import { istDate, longDay } from "@/lib/format";
import { dateParam } from "@/lib/url-state";
import { CallKpis } from "./call-kpis";
import { CallsTable } from "./calls-table";
import { LogCall } from "./log-call";

/** The sales call log for one day (?date=). */
export function ContactsScreen() {
  const me = useMe();
  const date = dateParam(useSearchParams().get("date"), istDate());
  const contacts = useContacts({ date });
  const admin = me.role === "admin";

  return (
    <>
      <PageBar title="Contact log" note="Every call, approved or not, so the day's numbers add up.">
        <LogCall />
      </PageBar>
      <DateJump action="/contacts" name="date" label="Day" type="date" value={date} after={longDay(`${date}T12:00:00+05:30`)} />
      <Loaded query={contacts}>
        {(data) => (
          <>
            <CallKpis rows={data.items} />
            {admin && data.counts.length > 1 && (
              <Panel title="By salesperson">
                <SalesCountsTable label="Calls by salesperson" counts={data.counts} followUps />
              </Panel>
            )}
            <CallsTable rows={data.items} showBy={admin} />
          </>
        )}
      </Loaded>
    </>
  );
}
