"use client";
import { useState } from "react";
import { ComboInput, TextInput } from "@/components/shared/fields";
import { useClientLookup } from "@/hooks/sales/clients/use-client-lookup";
import { useClients } from "@/hooks/sales/clients/use-clients";
import type { JobFormErrors } from "@/lib/jobs/form";
import { mobileDigits } from "@/lib/sales/phone";
import type { Client } from "@/lib/types";
import type { JobValues, SetValues } from "../values";

export const fromClient = (c: Client): Partial<JobValues> => ({
  client: c.name,
  phone: mobileDigits(c.phone),
  whatsapp: mobileDigits(c.whatsapp ?? c.phone),
  city: c.city ?? "Hyderabad",
  address: c.address ?? "",
  maps_url: c.maps_url ?? "",
});

/** Who the job is for: pick a client on file, or type a new one. */
export function ClientFields({ values, set, errors }: { values: JobValues; set: SetValues; errors: JobFormErrors }) {
  const clients = useClients({ limit: 500 }).data?.items ?? [];
  const known = useClientLookup(mobileDigits(values.phone)).data;
  // The WhatsApp box copies the phone until someone types in it.
  const [own, setOwn] = useState(!!values.whatsapp && values.whatsapp !== values.phone);

  return (
    <>
      <ComboInput
        name="client"
        label="Client"
        isRequired
        maxLength={120}
        value={values.client}
        onChange={(client) => set({ client })}
        onPick={(id) => {
          const picked = clients.find((c) => c.id === id);
          if (!picked) return;
          setOwn(false);
          set(fromClient(picked));
        }}
        options={clients.map((c) => ({ id: c.id, label: c.name, description: mobileDigits(c.phone) }))}
        error={errors.client}
      />
      <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <TextInput
          name="phone"
          label="Phone number"
          prefix="+91"
          type="tel"
          inputMode="tel"
          isRequired
          maxLength={20}
          value={values.phone}
          onChange={(phone) => set(own ? { phone } : { phone, whatsapp: phone })}
          error={errors.phone}
          description={known && known.name !== values.client ? `Saved as ${known.name}: the job is added to that client.` : undefined}
        />
        <TextInput
          name="whatsapp"
          label="WhatsApp number"
          prefix="+91"
          type="tel"
          inputMode="tel"
          isRequired
          maxLength={20}
          value={values.whatsapp}
          onChange={(whatsapp) => {
            setOwn(true);
            set({ whatsapp });
          }}
          error={errors.whatsapp}
          description="The check-in code is sent here on the shoot day."
        />
      </div>
    </>
  );
}
