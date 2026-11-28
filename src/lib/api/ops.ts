import type { AssignQueue, CheckinPending, ExtraTimeRow, HoursRow, LeaveRow, Reelmaker, ReviewRow } from "@/lib/types";
import { endpoints } from "./endpoints";
import { del, get, type Params, post } from "./helpers";

export interface LeaveInput {
  reelmaker_id: string;
  from: string;
  to: string;
  note: string | null;
}

export type ExtraTimeDecision = { charge: false } | { charge: true; amount: number };

export interface HoursMonth {
  month: string;
  items: HoursRow[];
}

export const getAssignQueue = () => get<AssignQueue>(endpoints.assign.queue);
export const getLeave = () => get<LeaveRow[]>(endpoints.assign.leave);
export const addLeave = (input: LeaveInput) => post(endpoints.assign.leave, input);
export const removeLeave = (leaveId: string) => del(endpoints.assign.leaveById(leaveId));
export const getReelmakers = (params?: Params) => get<Reelmaker[]>(endpoints.reelmakers, params);
export const getReview = () => get<ReviewRow[]>(endpoints.review.base);
export const getPendingCheckins = () => get<CheckinPending[]>(endpoints.review.checkinsPending);
export const getExtraTime = (params: Params) => get<ExtraTimeRow[]>(endpoints.extraTime.base, params);
export const decideExtraTime = (extraId: string, decision: ExtraTimeDecision) => post(endpoints.extraTime.decision(extraId), decision);
export const getHours = (params: Params) => get<HoursMonth>(endpoints.hours, params);
