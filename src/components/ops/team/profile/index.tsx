"use client";
import { useSearchParams } from "next/navigation";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { AddLeave } from "@/components/ops/assign/leave";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { FilterSelect } from "@/components/shared/filter-select";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Kpi, Kpis, Panel, StatusChip } from "@/components/ui";
import { useReelmakers } from "@/hooks/ops/assign/use-reelmakers";
import { useHoursDetail } from "@/hooks/ops/team/use-hours-detail";
import { duration, fullDate, istDate, monthName, phone } from "@/lib/format";
import { shiftMonth } from "@/lib/jobs/calendar";
import { jobHref } from "@/lib/links";
import { monthParam } from "@/lib/url-state";

/** One reelmaker: /team/view?id=<id>. Their month of shoots and hours. */
export function ReelmakerProfileScreen() {
  const sp = useSearchParams();
  const id = sp.get("id") ?? "";
  const thisMonth = istDate().slice(0, 7);
  const month = monthParam(sp.get("month"), thisMonth);
  const everyone = useReelmakers({ include_inactive: true });
  const person = everyone.data?.find((r) => r.id === id);
  const hours = useHoursDetail(id, month);
  useCrumb(person?.full_name);
  const months = Array.from({ length: 14 }, (_, i) => shiftMonth(thisMonth, 1 - i));

  return (
    <>
      <PageBar
        back={{ href: "/team", label: "Back to reelmakers" }}
        title={person?.full_name ?? "Reelmaker"}
        subtitle={
          person &&
          [person.kind === "full_time" ? "Full-time" : "Freelance", person.base_city, person.phone ? phone(person.phone) : null]
            .filter(Boolean)
            .join(" · ")
        }
      >
        <FilterSelect label="Month" param="month" value={month} options={months.map((m) => ({ id: m, label: monthName(m) }))} />
        {everyone.data && <AddLeave reelmakers={everyone.data} reelmakerId={id} />}
      </PageBar>
      <Loaded query={hours} notFound="This reelmaker does not exist.">
        {(data) => {
          const booked = data.items.reduce((sum, i) => sum + i.booked_minutes, 0);
          const extra = data.items.reduce((sum, i) => sum + i.extra_minutes, 0);
          const withExtra = data.items.filter((i) => i.extra_minutes > 0).length;
          const toCome = data.items.filter((i) => Date.parse(i.starts_at) > Date.now()).length;
          return (
            <>
              <Kpis>
                <Kpi label={`Hours in ${monthName(month)}`} value={duration(booked + extra)} note="Booked + extra time" />
                <Kpi label="Booked time" value={duration(booked)} note={monthName(month)} />
                <Kpi label="Extra time" value={duration(extra)} note={`${withExtra} ${withExtra === 1 ? "job" : "jobs"}`} />
                <Kpi label="Shoots" value={data.items.length} note={`${toCome} still to come`} />
              </Kpis>
              <Panel title="Shoots this month">
                <DataTable
                  label="Shoots"
                  minWidth={760}
                  isEmpty={!data.items.length}
                  empty="No shoots this month."
                  columns={[
                    { label: "Job ID" },
                    { label: "Client" },
                    { label: "Shoot date" },
                    { label: "Status" },
                    { label: "Booked", align: "end" },
                    { label: "Extra", align: "end" },
                    { label: "Total", align: "end" },
                  ]}
                >
                  {data.items.map((i) => (
                    <Row key={i.job_id} href={jobHref(i.job_id)}>
                      <Cell className="font-mono font-medium whitespace-nowrap">{i.code}</Cell>
                      <Cell>{i.client_name}</Cell>
                      <Cell className="whitespace-nowrap">{fullDate(i.starts_at)}</Cell>
                      <Cell>
                        <StatusChip status={i.job_status} />
                      </Cell>
                      <Cell className="text-right font-mono whitespace-nowrap">{duration(i.booked_minutes)}</Cell>
                      <Cell className="text-right font-mono whitespace-nowrap">{i.extra_minutes ? duration(i.extra_minutes) : "–"}</Cell>
                      <Cell className="text-right font-mono whitespace-nowrap">{duration(i.booked_minutes + i.extra_minutes)}</Cell>
                    </Row>
                  ))}
                </DataTable>
              </Panel>
            </>
          );
        }}
      </Loaded>
    </>
  );
}
