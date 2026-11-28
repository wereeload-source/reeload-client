import type { ContactOutcome, Contacts, PriceChange } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, type Params, post } from "./helpers";

export interface LogContactInput {
  client_name: string;
  phone: string | null;
  outcome: ContactOutcome;
  note: string | null;
}

export const getContacts = (params: Params) => get<Contacts>(endpoints.contacts, params);
export const logContact = (input: LogContactInput) => post(endpoints.contacts, input);
export const getPriceChanges = (params: Params) => get<PriceChange[]>(endpoints.priceChanges.base, params);
export const decidePriceChange = (changeId: string, approve: boolean) => post(endpoints.priceChanges.decision(changeId), { approve });
