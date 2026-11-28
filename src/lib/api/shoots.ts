import type { CheckinState, Shoot } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, type Params, post } from "./helpers";

export type RespondInput = { accept: true } | { accept: false; reason: string };

export const getMyShoots = (params: Params) => get<Shoot[]>(endpoints.shoots.base, params);
export const getMyShoot = (jobId: string) => get<Shoot>(endpoints.shoots.byId(jobId));
export const respondToShoot = (jobId: string, input: RespondInput) => post(endpoints.shoots.respond(jobId), input);
export const dropOutOfShoot = (jobId: string, reason: string) => post(endpoints.shoots.dropOut(jobId), { reason });
export const getMyCheckin = (jobId: string) => get<CheckinState>(endpoints.shoots.checkin(jobId));
export const startCheckin = (jobId: string) => post<{ sent_to: string; sends_left: number }>(endpoints.shoots.checkinStart(jobId));
export const verifyCheckinCode = (jobId: string, code: string) => post(endpoints.shoots.checkinVerify(jobId), { code });
export const completeCheckin = (jobId: string, input: { selfie_upload_id: string; location_upload_id: string }) =>
  post(endpoints.shoots.checkinComplete(jobId), input);
