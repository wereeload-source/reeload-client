import type { Dashboard, Role, Setting, UserRow } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, patch, post, put } from "./helpers";

export interface CreateUserInput {
  full_name: string;
  email: string;
  phone: string | null;
  password: string;
  role: Role;
  kind?: string;
  base_city?: string;
}

export const getDashboard = () => get<Dashboard>(endpoints.dashboard);
export const getUsers = () => get<UserRow[]>(endpoints.users.base);
export const createUser = (input: CreateUserInput) => post(endpoints.users.base, input);
export const setUserActive = (userId: string, active: boolean) => patch(endpoints.users.byId(userId), { active });
export const resetUserPassword = (userId: string, password: string) => post(endpoints.users.password(userId), { password });
export const getSettings = () => get<Setting[]>(endpoints.settings.base);
export const saveSetting = (key: string, value: number | boolean) => put(endpoints.settings.byKey(key), { value });
