import type { Candidate, Job, JobActivity, JobCounts, JobPayments, Paged, PaymentMethod, ShareLink, UploadRow } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, type Params, patch, post, put } from "./helpers";

export type CheckinInfo = {
  verified_at: string | null;
  completed_at: string | null;
  method: string | null;
  release_in_seconds?: number;
  requested_at: string;
  otp_sends?: number;
  max_sends?: number;
  otp_expires_at?: string | null;
  reelmaker?: string;
  reelmaker_phone?: string | null;
} | null;

export interface CreateJobInput {
  client: { name: string; phone: string; [key: string]: unknown };
  job: { city: string; [key: string]: unknown };
  [key: string]: unknown;
}

export interface AdvanceInput {
  amount: number;
  method: PaymentMethod;
  reference: string | null;
  paid_on?: string;
}

export type UpdateJobInput = Record<string, string | number | boolean | null>;

export interface RescheduleInput {
  starts_at: string;
  duration_minutes?: number;
  reason: string | null;
}

export interface PriceChangeInput {
  delta: number;
  reason: string;
}

export interface ExtraTimeInput {
  minutes: number;
  note: string | null;
}

export const listJobs = (params: Params) => get<Paged<Job>>(endpoints.jobs.base, params);
export const getJobCounts = () => get<JobCounts>(endpoints.jobs.counts);
export const getJobActivity = (jobId: string) => get<JobActivity>(endpoints.jobs.activity(jobId));
export const getJob = (jobId: string) => get<Job>(endpoints.jobs.byId(jobId));
export const createJob = (input: CreateJobInput) => post<Job>(endpoints.jobs.base, input);
export const updateJob = (jobId: string, input: UpdateJobInput) => patch<Job>(endpoints.jobs.byId(jobId), input);
export const setAgreedAmount = (jobId: string, amount: number) => put<Job>(endpoints.jobs.amount(jobId), { agreed_amount: amount });
export const recordAdvance = (jobId: string, input: AdvanceInput) => post(endpoints.jobs.advance(jobId), input);
export const confirmJob = (jobId: string) => post(endpoints.jobs.confirm(jobId));
export const rescheduleJob = (jobId: string, input: RescheduleInput) => post(endpoints.jobs.reschedule(jobId), input);
export const requestPriceChange = (jobId: string, input: PriceChangeInput) => post(endpoints.jobs.priceChanges(jobId), input);
export const releaseWork = (jobId: string) => post(endpoints.jobs.release(jobId));
export const sendBack = (jobId: string, note: string) => post(endpoints.jobs.sendBack(jobId), { note });
export const addExtraTime = (jobId: string, input: ExtraTimeInput) => post(endpoints.jobs.extraTime(jobId), input);
export const getJobCheckin = (jobId: string) => get<CheckinInfo>(endpoints.jobs.checkin(jobId));
export const releaseCheckin = (jobId: string, reason: string) => post(endpoints.jobs.checkinRelease(jobId), { reason });
export const getJobPayments = (jobId: string) => get<JobPayments>(endpoints.jobs.payments(jobId));
export const getJobUploads = (jobId: string) => get<UploadRow[]>(endpoints.jobs.uploads(jobId));
export const getShareLinks = (jobId: string) => get<ShareLink[]>(endpoints.jobs.shareLinks(jobId));
export const createShareLink = (jobId: string, includeRaw: boolean) =>
  post<{ url: string }>(endpoints.jobs.shareLinks(jobId), { include_raw: includeRaw });
export const revokeShareLink = (linkId: string) => post(endpoints.shareLinks.revoke(linkId));
export const getCandidates = (jobId: string) => get<Candidate[]>(endpoints.jobs.candidates(jobId));
export const assignJob = (jobId: string, reelmakerId: string, replace?: boolean, reason?: string | null) =>
  post(endpoints.jobs.assign(jobId), { reelmaker_id: reelmakerId, ...(replace ? { replace } : {}), ...(reason ? { reason } : {}) });
