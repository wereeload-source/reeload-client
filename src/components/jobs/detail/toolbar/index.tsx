"use client";
import { Pencil } from "lucide-react";
import { LinkButton } from "@/components/shared/link-button";
import { editJobHref } from "@/lib/links";
import type { Job, Role } from "@/lib/types";
import { AddExtraTime, CreateShareLink, ReleaseWork, SendBack } from "../actions";
import { RequestPriceChange } from "../price-change";
import { Reschedule } from "../reschedule";

/** What the person may see of the price, for the price change button. */
export type Price = { current: number; received: number; pending: boolean };

/** The buttons this role may use on a job in its current status. Renders nothing when there are none. */
export function JobToolbar({ job, role, allowRaw, price }: { job: Job; role: Role; allowRaw: boolean; price?: Price }) {
  const sales = role === "admin" || role === "sales";
  const staff = role === "admin" || role === "ops";
  const id = job.id;
  const s = job.status;
  const draft = s === "lead" || s === "draft";
  const canLink = staff && (["paid", "delivered"].includes(s) || (role === "admin" && s === "released"));
  const movable = ["confirmed", "assigned", "accepted"].includes(s) || (staff && draft);

  const actions = [
    sales && draft && (
      <LinkButton key="edit" href={editJobHref(id)} variant="outline">
        <Pencil aria-hidden className="size-4" /> Edit job
      </LinkButton>
    ),
    (sales || staff) && movable && <Reschedule key="move" job={job} />,
    sales && price && !draft && !["cancelled", "closed"].includes(s) && (
      <RequestPriceChange key="price" job={job} current={price.current} received={price.received} isDisabled={price.pending} />
    ),
    staff && ["accepted", "reached", "uploaded", "released"].includes(s) && <AddExtraTime key="extra" jobId={id} />,
    canLink && <CreateShareLink key="link" jobId={id} allowRaw={allowRaw} />,
    staff && s === "uploaded" && <SendBack key="back" jobId={id} />,
    staff && s === "uploaded" && <ReleaseWork key="release" jobId={id} />,
  ].filter(Boolean);

  if (!actions.length) return null;
  return (
    <div role="toolbar" aria-label="Job actions" className="flex flex-wrap gap-2">
      {actions}
    </div>
  );
}
