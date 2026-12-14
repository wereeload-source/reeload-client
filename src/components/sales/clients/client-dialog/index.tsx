"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckInput, SelectInput, TextAreaInput, TextInput } from "@/components/shared/fields";
import { FormModal, InvalidFields } from "@/components/shared/form-dialog";
import { useSaveClient } from "@/hooks/sales/clients/use-save-client";
import { clientHref } from "@/lib/links";
import { CITIES } from "@/lib/sales/cities";
import { mobileDigits } from "@/lib/sales/phone";
import type { Client } from "@/lib/types";
import { fieldErrors } from "@/lib/validations";
import { clientSchema } from "@/lib/validations/sales";

/** Adds a client, or edits `client`. Each phone number belongs to one client. */
export function ClientDialog({ client, open, onOpenChange }: { client?: Client; open: boolean; onOpenChange: (open: boolean) => void }) {
  // Mounted only while open, so it starts from the saved values every time.
  return open && <ClientForm client={client} onOpenChange={onOpenChange} />;
}

function ClientForm({ client, onOpenChange }: { client?: Client; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const save = useSaveClient();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phone, setPhone] = useState(mobileDigits(client?.phone ?? ""));
  const [whatsapp, setWhatsapp] = useState(mobileDigits(client?.whatsapp ?? ""));
  const [same, setSame] = useState(!client?.whatsapp || mobileDigits(client.whatsapp) === mobileDigits(client.phone));
  const cities = client?.city && !CITIES.some((c) => c.id === client.city) ? [{ id: client.city, label: client.city }, ...CITIES] : CITIES;

  async function submit(f: FormData) {
    const parsed = clientSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      throw new InvalidFields();
    }
    setErrors({});
    const v = parsed.data;
    const saved = await save.mutateAsync({
      clientId: client?.id,
      input: {
        ...v,
        contact_name: v.contact_name || null,
        address: v.address || null,
        maps_url: v.maps_url || null,
      },
    });
    if (!client) router.push(clientHref(saved.id));
  }

  return (
    <FormModal
      open
      onOpenChange={onOpenChange}
      title={client ? "Edit client" : "Add client"}
      description="Clients are matched by phone number, so each number can belong to one client."
      submitLabel={client ? "Save changes" : "Add client"}
      success={client ? "Client saved" : "Client added"}
      width="sm:max-w-[520px]"
      onSubmit={submit}
    >
      <TextInput name="name" label="Client / business name" isRequired maxLength={120} defaultValue={client?.name} error={errors.name} />
      <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <TextInput name="contact_name" label="Contact person" maxLength={120} defaultValue={client?.contact_name ?? ""} />
        <TextInput
          name="phone"
          label="Phone number"
          prefix="+91"
          type="tel"
          inputMode="tel"
          isRequired
          maxLength={20}
          value={phone}
          onChange={setPhone}
          error={errors.phone}
        />
      </div>
      <TextInput
        name="whatsapp"
        label="WhatsApp number"
        prefix="+91"
        type="tel"
        inputMode="tel"
        isRequired
        maxLength={20}
        value={same ? phone : whatsapp}
        onChange={(v) => {
          setSame(false);
          setWhatsapp(v);
        }}
        error={errors.whatsapp}
        description="The shoot-day check-in code is sent here."
      />
      <CheckInput
        name="same"
        label="WhatsApp is the same as phone"
        isSelected={same}
        onChange={(v) => {
          setSame(v);
          if (!v) setWhatsapp(phone);
        }}
      />
      <SelectInput name="city" label="City" options={cities} defaultValue={client?.city ?? "Hyderabad"} isRequired error={errors.city} />
      <TextAreaInput name="address" label="Address" rows={3} maxLength={300} defaultValue={client?.address ?? ""} />
      <TextInput
        name="maps_url"
        label="Google Maps link"
        maxLength={500}
        defaultValue={client?.maps_url ?? ""}
        placeholder="maps.app.goo.gl/…"
        error={errors.maps_url}
      />
    </FormModal>
  );
}
