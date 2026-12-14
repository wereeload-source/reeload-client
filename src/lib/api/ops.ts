import type {
  AssignQueue,
  CalendarBoard,
  CheckinPending,
  ExtraTimeRow,
  HoursDetail,
  HoursRow,
  LeaveList,
  Reelmaker,
  ReviewList,
} from "@/lib/types";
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

export const getAssignQueue = (params?: Params) => get<AssignQueue>(endpoints.assign.queue, params);
export const getLeave = (params?: Params) => get<LeaveList>(endpoints.assign.leave, params);
export const getCalendarBoard = (params: Params) => get<CalendarBoard>(endpoints.calendarBoard, params);
export const getHoursDetail = (reelmakerId: string, params: Params) => get<HoursDetail>(endpoints.hoursFor(reelmakerId), params);
export const addLeave = (input: LeaveInput) => post(endpoints.assign.leave, input);
export const removeLeave = (leaveId: string) => del(endpoints.assign.leaveById(leaveId));
export const getReelmakers = (params?: Params) => get<Reelmaker[]>(endpoints.reelmakers, params);
export const getReview = (params?: Params) => get<ReviewList>(endpoints.review.base, params);
export const getPendingCheckins = () => get<CheckinPending[]>(endpoints.review.checkinsPending);
export const getExtraTime = (params: Params) => get<ExtraTimeRow[]>(endpoints.extraTime.base, params);
export const decideExtraTime = (extraId: string, decision: ExtraTimeDecision) => post(endpoints.extraTime.decision(extraId), decision);
export const getHours = (params: Params) => get<HoursMonth>(endpoints.hours, params);
