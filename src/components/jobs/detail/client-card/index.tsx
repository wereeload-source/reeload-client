import { Link } from "@heroui/react";
import { MapPin, MessageSquare } from "lucide-react";
import { Details, Panel } from "@/components/ui";
import { duration, fullDate, phone, timeRange } from "@/lib/format";
import type { Job } from "@/lib/types";

/** Who the shoot is for, when and where it is, and the brief. */
export function ClientCard({ job }: { job: Job }) {
  const address = [job.address, job.area, job.city].filter((part, i, all) => part && !all.slice(0, i).join(" ").includes(part));
  const extra = (job.extra_time ?? []).reduce((sum, e) => sum + e.minutes, 0);
  return (
    <>
      <Panel title="Client and shoot" icon={MapPin}>
        <Details
          items={[
            { label: "Client", value: job.client_name },
            { label: "Phone / WhatsApp", value: <span className="font-mono">{phone(job.client_phone)}</span> },
            { label: "Shoot date", value: job.starts_at ? fullDate(job.starts_at) : "Not set" },
            {
              label: "Time window",
              value: job.starts_at
                ? `${timeRange(job.starts_at, job.duration_minutes)}${extra ? ` (+${duration(extra)} extra)` : ""}`
                : "Not set",
            },
            {
              label: "Address",
              value: (
                <>
                  {address.join(", ")}
                  {job.maps_url && (
                    <Link
                      href={job.maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block w-fit text-[13px] font-medium text-brand-700"
                    >
                      Open in Google Maps
                    </Link>
                  )}
                </>
              ),
            },
            {
              label: "On-site contact",
              value: job.onsite_contact_name
                ? `${job.onsite_contact_name}${job.onsite_contact_phone ? ` · ${phone(job.onsite_contact_phone)}` : ""}`
                : "Not given",
            },
            {
              label: "Consent",
              value: job.consent ? (
                <span className="text-okt">Footage and location consent recorded ✓</span>
              ) : (
                <span className="text-badt">Client consent is not recorded yet</span>
              ),
            },
          ]}
        />
      </Panel>
      <Panel title="Brief" icon={MessageSquare}>
        <p className="m-0 text-[13px] leading-5 whitespace-pre-line">
          {job.brief || <span className="text-mute">No brief written for this job.</span>}
        </p>
      </Panel>
    </>
  );
}
