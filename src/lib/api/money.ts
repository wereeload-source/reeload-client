import type { JobPayments, Ledger, PaymentMethod, Receipt } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, getFile, type Params, post } from "./helpers";

export interface RecordPaymentInput {
  amount: number;
  method: PaymentMethod;
  reference: string | null;
}

export const getLedger = (params: Params) => get<Ledger>(endpoints.payments.ledger, params);
export const getLedgerJob = (jobId: string) => get<JobPayments>(endpoints.jobs.payments(jobId));
export const getReceipt = (paymentId: string) => get<Receipt>(endpoints.payments.receipt(paymentId));
export const recordPayment = (jobId: string, input: RecordPaymentInput) => post(endpoints.jobs.payments(jobId), input);
export const getLedgerCsv = (params: Params) => getFile(endpoints.payments.ledgerCsv, params);
