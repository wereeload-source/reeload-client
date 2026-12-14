import { Card } from "@heroui/react";
import { Respond } from "@/components/reelmaker/home/respond";
import { LinkButton } from "@/components/shared/link-button";
import { Chip } from "@/components/ui";
import { hours, isToday, longDay, window_ } from "@/lib/format";
import { shootHref } from "@/lib/links";
import type { Shoot } from "@/lib/types";

/** One upcoming shoot: accept / decline while it is a request, then "Open job". */
export function ShootCard({ shoot: s }: { shoot: Shoot }) {
  const pending = s.assignment_status === "pending";
  return (
    <Card className="gap-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[13px] font-medium">
          {isToday(s.starts_at) ? "Today" : longDay(s.starts_at)} · {window_(s.starts_at, s.duration_minutes)}
        </span>
        {pending ? <Chip tone="warn">Awaiting accept</Chip> : <Chip tone="ok">Accepted</Chip>}
      </div>
      <div>
        <div className="font-display text-lg font-semibold">{s.client_name}</div>
        <div className="mt-0.5 text-sm text-mute2">
          {s.address ? `${s.address}, ${s.city}` : s.city} · {hours(s.duration_minutes)}
        </div>
      </div>
      {pending && s.brief && <p className="m-0 text-sm text-mute2">{s.brief}</p>}
      {pending ? (
        <Respond jobId={s.job_id} />
      ) : (
        <LinkButton href={shootHref(s.job_id)} size="lg" className="w-full bg-ink">
          Open job
        </LinkButton>
      )}
    </Card>
  );
}

/** This month's hours, with a link to the detail. */
export function HoursCard({ total }: { total: number }) {
  return (
    <Card className="flex-row items-center justify-between p-4">
      <div>
        <div className="text-[13px] text-mute">My hours this month</div>
        <div className="font-display text-[26px] font-bold">{total} h</div>
      </div>
      <LinkButton href="/m/hours" variant="ghost" className="font-semibold text-brand">
        Details
      </LinkButton>
    </Card>
  );
}
