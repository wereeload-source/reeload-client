"use client";
import { LinkButton } from "@/components/shared/link-button";
import { PageBar } from "@/components/shared/page-bar";
import { Columns, Note } from "@/components/ui";
import { fullDay } from "@/lib/format";
import { ActivityPanel } from "./activity-panel";
import { ApprovalsPanel } from "./approvals-panel";
import { HoursPanel } from "./hours-panel";
import { DashboardKpis } from "./kpis";
import { TodaysShoots } from "./todays-shoots";
import { UnassignedJobs } from "./unassigned-jobs";

/** The admin's home: numbers, today's shoots, unassigned jobs, hours, approvals and activity. */
export function DashboardScreen() {
  return (
    <>
      <PageBar eyebrow={fullDay()} title="Today at Reeload">
        <LinkButton href="/jobs?s=paid" variant="outline">
          Create download link
        </LinkButton>
        <LinkButton href="/users">New user</LinkButton>
      </PageBar>
      <DashboardKpis />
      <Columns>
        <TodaysShoots />
        <UnassignedJobs />
      </Columns>
      <Columns>
        <HoursPanel />
        <ApprovalsPanel />
        <ActivityPanel />
      </Columns>
      <Note className="text-xs">Money is visible to Admin, Sales and Accounts only.</Note>
    </>
  );
}
