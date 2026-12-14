"use client";
import { Button } from "@heroui/react";
import { UserPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FilterSelect } from "@/components/shared/filter-select";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { SearchBox } from "@/components/shared/search-box";
import { Note } from "@/components/ui";
import { useClients } from "@/hooks/sales/clients/use-clients";
import type { Client } from "@/lib/types";
import { textParam } from "@/lib/url-state";
import { ClientDialog } from "../client-dialog";
import { ClientsTable } from "./table";

/** Every client. Search and city live in the address; the API does the filtering. */
export function ClientsScreen() {
  const sp = useSearchParams();
  const q = textParam(sp.get("q"));
  const city = textParam(sp.get("city"));
  const clients = useClients({ q: q || undefined, city: city || undefined });
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Client>();
  const total = clients.data?.total;

  return (
    <>
      <PageBar
        title="Clients"
        subtitle={`${total === undefined ? "" : `${total} ${total === 1 ? "client" : "clients"} · `}repeat clients are matched by phone number`}
      >
        <Button onPress={() => setAdding(true)}>
          <UserPlus aria-hidden className="size-4" /> Add client
        </Button>
      </PageBar>
      <div className="flex flex-wrap items-center gap-2">
        <SearchBox placeholder="Search by name or phone number" value={q} />
        <FilterSelect
          label="City"
          param="city"
          value={city}
          options={[{ id: "all", label: "All" }, ...(clients.data?.cities ?? []).map((c) => ({ id: c, label: c }))]}
        />
      </div>
      <Loaded query={clients}>
        {(data) => (
          <>
            <ClientsTable rows={data.items} onEdit={setEditing} />
            {data.total > data.items.length && (
              <Note>
                Showing {data.items.length} of {data.total}. Search to see the rest.
              </Note>
            )}
          </>
        )}
      </Loaded>
      <ClientDialog open={adding} onOpenChange={setAdding} />
      <ClientDialog client={editing} open={!!editing} onOpenChange={(open) => !open && setEditing(undefined)} />
    </>
  );
}
