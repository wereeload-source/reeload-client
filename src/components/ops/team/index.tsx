"use client";
import { useSearchParams } from "next/navigation";
import { DateJump } from "@/components/shared/date-jump";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { Note } from "@/components/ui";
import { useReelmakers } from "@/hooks/ops/assign/use-reelmakers";
import { useHours } from "@/hooks/ops/team/use-hours";
import { istDate } from "@/lib/format";
import { monthParam } from "@/lib/url-state";
import { HoursTable } from "./hours-table";

// Hours only: the system does not calculate pay.
export function TeamScreen() {
  const month = monthParam(useSearchParams().get("month"), istDate().slice(0, 7));
  const reelmakers = useReelmakers({ include_inactive: true });
  const hours = useHours({ month });
  return (
    <>
      <PageBar title="Reelmakers and leave" note="Booked time plus extra time. Pay is worked out outside the app." />
      <DateJump action="/team" name="month" label="Month" type="month" value={month} />
      <Loaded query={reelmakers}>{(list) => <HoursTable reelmakers={list} hours={hours.data?.items ?? []} />}</Loaded>
      <Note>Leave is added and removed on the Unassigned page, where it blocks bookings.</Note>
    </>
  );
}
