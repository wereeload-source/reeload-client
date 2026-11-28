import type { Notifications } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, type Params, post } from "./helpers";

export const getNotifications = (params: Params) => get<Notifications>(endpoints.notifications.base, params);
export const markNoticeRead = (noticeId: string) => post(endpoints.notifications.read(noticeId));
export const markAllNoticesRead = () => post(endpoints.notifications.readAll);
