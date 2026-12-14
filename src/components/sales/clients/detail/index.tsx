"use client";
import { Button, Link } from "@heroui/react";
import { MapPin, MessageSquare, Pencil, Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useCrumb } from "@/components/layout/breadcrumbs";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { LinkButton } from "@/components/shared/link-button";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { ActivityList, Chip, Column, Columns, Details, Panel, StatusChip } from "@/components/ui";
import { useClient } from "@/hooks/sales/clients/use-client";
import { dateOnly, inr, monthName, num, phone, stamp } from "@/lib/format";
import { jobHref, newJobHref } from "@/lib/links";
import { type ClientDetail, OUTCOME_LABEL } from "@/lib/types";
import { ClientDialog } from "../client-dialog";

/** One client: /clients/view?id=<id>. */
export function ClientDetailScreen() {
  const id = useSearchParams().get("id") ?? "";
  const client = useClient(id);
  const [editing, setEditing] = useState(false);
  useCrumb(client.data?.name);

  return (
    <Loaded query={client} notFound="This client does not exist.">
      {(c) => {
        const repeat = c.total_jobs > 1;
        const since = monthName(c.created_at.slice(0, 7));
        return (
          <>
            <PageBar
              back={{ href: "/clients", label: "Back to clients" }}
              title={c.name}
              badge={repeat && <Chip tone="brand">Repeat client</Chip>}
              subtitle={`${repeat ? "Repeat client" : "Client"} since ${since} · ${c.total_jobs} ${c.total_jobs === 1 ? "job" : "jobs"}`}
            >
              <Button variant="outline" onPress={() => setEditing(true)}>
                <Pencil aria-hidden className="size-4" /> Edit client
              </Button>
              <LinkButton href={newJobHref(c.id)}>
                <Plus aria-hidden className="size-4" /> Create job
              </LinkButton>
            </PageBar>
            <Columns align="start">
              <Column size="side" as="aside" label="About the client">
                <ContactPanel client={c} />
                <Panel title="Summary">
                  <Details
                    items={[
                      { label: "Total jobs", value: <span className="font-mono">{c.total_jobs}</span> },
                      { label: "Total agreed", value: <span className="font-mono">{inr(c.total_agreed)}</span> },
                      {
                        label: "Balance due",
                        value: <span className={`font-mono ${c.balance_due > 0 ? "text-bad" : ""}`}>{inr(c.balance_due)}</span>,
                      },
                    ]}
                  />
                </Panel>
              </Column>
              <Column size="main">
                <Panel title="Jobs" aside={`${c.jobs.length} ${c.jobs.length === 1 ? "job" : "jobs"}`}>
                  <JobsOf client={c} />
                </Panel>
                <Panel title="Contact history">
                  <ActivityList
                    empty="No calls logged for this client."
                    items={c.contacts.map((call) => ({
                      id: call.id,
                      icon: MessageSquare,
                      title: [call.note, call.salesperson_name].filter(Boolean).join(" · "),
                      meta: `${stamp(call.created_at)} · ${OUTCOME_LABEL[call.outcome]}`,
                    }))}
                  />
                </Panel>
              </Column>
            </Columns>
            <ClientDialog client={c} open={editing} onOpenChange={setEditing} />
          </>
        );
      }}
    </Loaded>
  );
}

function ContactPanel({ client: c }: { client: ClientDetail }) {
  return (
    <Panel title="Contact">
      <Details
        items={[
          { label: "Contact person", value: c.contact_name },
          { label: "Phone", value: <span className="font-mono">{phone(c.phone)}</span> },
          { label: "WhatsApp", value: <span className="font-mono">{phone(c.whatsapp ?? c.phone)}</span> },
          { label: "City", value: c.city },
          { label: "Address", value: c.address },
        ]}
      />
      <p className="m-0 text-xs leading-4 text-mute">The shoot-day check-in code is sent to this WhatsApp number.</p>
      {c.maps_url && (
        <Link href={c.maps_url} target="_blank" rel="noopener noreferrer" className="w-fit gap-1.5 text-[13px] font-medium text-brand-700">
          <MapPin aria-hidden className="size-3.5" /> Open in Google Maps
        </Link>
      )}
    </Panel>
  );
}

function JobsOf({ client }: { client: ClientDetail }) {
  return (
    <DataTable
      label="Jobs of this client"
      minWidth={520}
      isEmpty={!client.jobs.length}
      empty="No jobs booked yet."
      columns={[
        { label: "Job ID" },
        { label: "Shoot date" },
        { label: "Status" },
        { label: "Agreed", align: "end" },
        { label: "Balance", align: "end" },
      ]}
    >
      {client.jobs.map((j) => (
        <Row key={j.id} href={jobHref(j.id)}>
          <Cell className="font-mono text-[13px] font-medium whitespace-nowrap">{j.code}</Cell>
          <Cell className="font-mono text-[13px] whitespace-nowrap">{j.starts_at ? dateOnly(j.starts_at) : "Not set"}</Cell>
          <Cell>
            <StatusChip status={j.status} />
          </Cell>
          <Cell className="text-right font-mono">{inr(j.agreed_amount)}</Cell>
          <Cell className={`text-right font-mono ${num(j.balance) > 0 ? "text-bad" : "text-mute"}`}>{inr(j.balance)}</Cell>
        </Row>
      ))}
    </DataTable>
  );
}
