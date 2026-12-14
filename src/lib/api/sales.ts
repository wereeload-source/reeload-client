import type { Client, ClientDetail, ClientList, ContactOutcome, Contacts, PriceChange } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, type Params, patch, post } from "./helpers";

export interface LogContactInput {
  client_name: string;
  phone: string | null;
  outcome: ContactOutcome;
  note: string | null;
  city?: string | null;
}

export interface ClientInput {
  name: string;
  contact_name: string | null;
  phone: string;
  whatsapp: string | null;
  city: string | null;
  address: string | null;
  maps_url: string | null;
}

export const getClients = (params: Params) => get<ClientList>(endpoints.clients.base, params);
export const getClient = (clientId: string) => get<ClientDetail>(endpoints.clients.byId(clientId));
export const lookupClient = (phone: string) => get<Client | null>(endpoints.clients.lookup, { phone });
export const createClient = (input: ClientInput) => post<Client>(endpoints.clients.base, input);
export const updateClient = (clientId: string, input: ClientInput) => patch<Client>(endpoints.clients.byId(clientId), input);

export const getContacts = (params: Params) => get<Contacts>(endpoints.contacts, params);
export const logContact = (input: LogContactInput) => post<{ client_id: string | null }>(endpoints.contacts, input);
export const getPriceChanges = (params: Params) => get<PriceChange[]>(endpoints.priceChanges.base, params);
export const decidePriceChange = (changeId: string, approve: boolean) => post(endpoints.priceChanges.decision(changeId), { approve });
