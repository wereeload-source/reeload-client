"use client";
import { Badge, Button, Popover, Spinner } from "@heroui/react";
import { Bell, CircleCheck, CircleX, Clock, IndianRupee, Info, TriangleAlert, Upload, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMarkAllNoticesRead } from "@/hooks/shared/notifications/use-mark-all-notices-read";
import { useMarkNoticeRead } from "@/hooks/shared/notifications/use-mark-notice-read";
import { useNotifications } from "@/hooks/shared/notifications/use-notifications";
import { useUnreadCount } from "@/hooks/shared/notifications/use-unread-count";
import { formatErrorMessage } from "@/lib/errors";
import { timeAgo } from "@/lib/format";
import { appLink } from "@/lib/links";
import { noticeTone, noticeTopic } from "@/lib/notices";
import type { Notifications } from "@/lib/types";

const TONE = {
  warn: { icon: TriangleAlert, color: "text-warn" },
  ok: { icon: CircleCheck, color: "text-ok" },
  bad: { icon: CircleX, color: "text-bad" },
  info: { icon: Info, color: "text-brand-700" },
};
const TOPIC = { people: UserPlus, late: Clock, money: IndianRupee, files: Upload };

/** The bell in the header: unread count, the latest notices, and "Mark all as read". */
export function NoticeBell({ dark }: { dark?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: unread = 0 } = useUnreadCount();
  const notices = useNotifications(open);
  const markRead = useMarkNoticeRead();
  const markAll = useMarkAllNoticesRead();

  async function openNotice(item: Notifications["items"][number]) {
    if (!item.read_at) await markRead.mutateAsync(item.id).catch(() => undefined);
    if (item.link?.startsWith("/")) router.push(appLink(item.link));
  }

  const items = notices.data?.items;
  return (
    <Popover onOpenChange={setOpen}>
      <Badge.Anchor>
        <Button
          isIconOnly
          variant="ghost"
          aria-label={unread ? `Notices, ${unread} unread` : "Notices"}
          className={`size-11 ${dark ? "text-white hover:bg-white/10 data-[pressed=true]:bg-white/10 aria-expanded:bg-white/10 data-[focus-visible=true]:bg-white/10" : "text-ink"}`}
        >
          <Bell aria-hidden className="size-5" />
        </Button>
        {unread > 0 && (
          <Badge color="danger" size="sm">
            {unread > 9 ? "9+" : unread}
          </Badge>
        )}
      </Badge.Anchor>
      <Popover.Content placement="bottom end" className="w-[360px] max-w-[calc(100vw-24px)]">
        <Popover.Dialog className="flex flex-col p-0">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <Popover.Heading className="text-sm font-semibold">Notices</Popover.Heading>
            {unread > 0 && (
              <Button size="sm" variant="ghost" onPress={() => markAll.mutate()}>
                Mark all as read
              </Button>
            )}
          </div>
          {notices.error ? (
            <p className="m-0 px-4 py-3 text-[13px] text-bad">{formatErrorMessage(notices.error)}</p>
          ) : !items ? (
            <div className="grid place-items-center p-4">
              <Spinner size="sm" aria-label="Loading notices" />
            </div>
          ) : items.length === 0 ? (
            <p className="m-0 py-4 text-center text-[13px] text-mute">No notices yet.</p>
          ) : (
            <ul className="m-0 flex max-h-[min(28rem,70vh)] list-none flex-col overflow-y-auto p-0">
              {items.map((n) => {
                const { icon, color } = TONE[noticeTone(n.title)];
                const topic = noticeTopic(n.title);
                const Icon = topic ? TOPIC[topic] : icon;
                return (
                  <li key={n.id} className="border-b border-line last:border-b-0">
                    <Button
                      variant="ghost"
                      fullWidth
                      onPress={() => void openNotice(n)}
                      className={`h-auto items-start gap-3 rounded-none whitespace-normal px-4 py-3 text-left ${n.read_at ? "" : "bg-infos"}`}
                    >
                      <Icon aria-hidden className={`mt-0.5 size-4 flex-none ${color}`} />
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className={`text-[13px] ${n.read_at ? "font-medium text-mute2" : "font-semibold text-ink"}`}>{n.title}</span>
                        {n.body && <span className="text-xs font-normal text-mute">{n.body}</span>}
                        <span className="text-[11px] font-normal text-mute">{timeAgo(n.created_at)}</span>
                      </span>
                      {!n.read_at && <span role="img" aria-label="Unread" className="mt-1.5 size-2 flex-none rounded-full bg-brand" />}
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="m-0 border-t border-line px-4 py-2.5 text-center text-[11px] text-mute">In-app notices only · no email or SMS</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
