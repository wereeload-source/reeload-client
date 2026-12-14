"use client";
import { useSearchParams } from "next/navigation";
import { FilterSelect } from "@/components/shared/filter-select";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { SearchBox } from "@/components/shared/search-box";
import { useReelmakers } from "@/hooks/ops/assign/use-reelmakers";
import { useHours } from "@/hooks/ops/team/use-hours";
import { istDate, monthName } from "@/lib/format";
import { shiftMonth } from "@/lib/jobs/calendar";
import { choiceParam, monthParam, textParam } from "@/lib/url-state";
import { ReelmakerList } from "./list";

const KINDS = [
  { id: "all", label: "All" },
  { id: "full_time", label: "Full-time" },
  { id: "freelance", label: "Freelance" },
] as const;

/** Everyone who shoots, with their next booking and hours. Hours only: the system does not calculate pay. */
export function TeamScreen() {
  const sp = useSearchParams();
  const thisMonth = istDate().slice(0, 7);
  const month = monthParam(sp.get("month"), thisMonth);
  const kind = choiceParam(
    sp.get("type"),
    KINDS.map((k) => k.id),
    "all",
  );
  const q = textParam(sp.get("q"));
  const city = textParam(sp.get("city"));

  const everyone = useReelmakers({ include_inactive: true });
  const list = useReelmakers({
    include_inactive: true,
    q: q || undefined,
    kind: kind === "all" ? undefined : kind,
    city: city || undefined,
  });
  const hours = useHours({ month });
  const cities = [...new Set((everyone.data ?? []).map((r) => r.base_city))].sort();
  const months = Array.from({ length: 12 }, (_, i) => shiftMonth(thisMonth, -i));
  const count = everyone.data?.length;

  return (
    <>
      <PageBar
        title="Reelmakers"
        subtitle={`${count ?? "…"} ${count === 1 ? "reelmaker" : "reelmakers"} · hours are booked time plus extra time, for ${monthName(month)}`}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchBox placeholder="Search by name" value={q} />
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect label="Type" param="type" value={kind} options={[...KINDS]} />
          <FilterSelect
            label="City"
            param="city"
            value={city}
            options={[{ id: "all", label: "All" }, ...cities.map((c) => ({ id: c, label: c }))]}
          />
          <FilterSelect label="Month" param="month" value={month} options={months.map((m) => ({ id: m, label: monthName(m) }))} />
        </div>
      </div>
      <Loaded query={list}>{(rows) => <ReelmakerList reelmakers={rows} hours={hours.data?.items} />}</Loaded>
    </>
  );
}
