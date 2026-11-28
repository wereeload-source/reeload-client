import type { Profile } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get, post } from "./helpers";

export interface LoginInput {
  loginType: "EMAIL_PASSWORD" | "PHONE_PASSWORD";
  identifier: string;
  password: string;
}

export interface ChangePasswordInput {
  current_password: string;
  new_password: string;
}

/** Sets the access_token and refresh_token cookies. The body carries no token. */
export const login = (input: LoginInput) => post<{ message: string; user: Profile }>(endpoints.auth.login, input);
export const logout = () => post<{ message: string }>(endpoints.auth.logout, {});
export const getMe = () => get<Profile>(endpoints.auth.me);
export const changePassword = (input: ChangePasswordInput) => post<{ ok: true }>(endpoints.auth.password, input);
