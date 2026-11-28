"use client";
import { Card } from "@heroui/react";
import { useMe } from "@/components/auth/session-gate";
import { MHeader, MMain } from "@/components/reelmaker/header";
import { Loaded } from "@/components/shared/loaded";
import { Empty } from "@/components/ui";
import { useHours } from "@/hooks/ops/team/use-hours";
import { useMyShoots } from "@/hooks/reelmaker/home/use-my-shoots";
import { fullDay, isToday, istDate } from "@/lib/format";
import { upcomingShoots } from "@/lib/reelmaker/shoots";
import { HoursCard, ShootCard } from "./shoot-card";

const UPCOMING = { when: "upcoming" };

/** "My shoots": requests to accept or decline, accepted shoots, and this month's hours. */
export function ReelmakerHomeScreen() {
  const me = useMe();
  const shoots = useMyShoots(UPCOMING);
  const hours = useHours({ month: istDate().slice(0, 7) });

  return (
    <>
      <MHeader
        title="My shoots"
        subtitle={`${me.full_name} · Reelmaker`}
        me={{ full_name: me.full_name, email: me.email, role: me.role }}
      />
      <MMain>
        <Loaded query={shoots}>
          {(all) => {
            const list = upcomingShoots(all);
            const today = list.filter((s) => isToday(s.starts_at)).length;
            return (
              <>
                <div className="text-[13px] font-medium text-mute">
                  {fullDay().replace(/,? \d{4}$/, "")} · {today} {today === 1 ? "shoot" : "shoots"} today
                </div>
                {list.length ? (
                  list.map((s) => <ShootCard key={s.job_id} shoot={s} />)
                ) : (
                  <Card className="p-4">
                    <Empty>No shoots booked. New requests appear here.</Empty>
                  </Card>
                )}
                <HoursCard total={hours.data?.items[0]?.total_hours ?? 0} />
              </>
            );
          }}
        </Loaded>
      </MMain>
    </>
  );
}
