import type { AxiosRequestConfig } from "axios";
import { api } from "./client";

/** Every JSON answer from the API is { data }. */
type Envelope<T> = { data: T };

export type Params = Record<string, string | number | boolean | undefined | null>;

/** Drops empty values so they do not become "?q=" in the address. */
const clean = (params?: Params): Params | undefined =>
  params ? Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== "")) : undefined;

/** The only way to call the API: each helper unwraps `{ data }`, so callers never read `res.data.data`. */
export const get = async <T>(url: string, params?: Params, config?: AxiosRequestConfig): Promise<T> =>
  (await api.get<Envelope<T>>(url, { ...config, params: clean(params) })).data.data;

export const post = async <T>(url: string, body: unknown = {}, config?: AxiosRequestConfig): Promise<T> =>
  (await api.post<Envelope<T>>(url, body, config)).data.data;

export const put = async <T>(url: string, body: unknown, config?: AxiosRequestConfig): Promise<T> =>
  (await api.put<Envelope<T>>(url, body, config)).data.data;

export const patch = async <T>(url: string, body: unknown, config?: AxiosRequestConfig): Promise<T> =>
  (await api.patch<Envelope<T>>(url, body, config)).data.data;

export const del = async <T = { ok: true }>(url: string, config?: AxiosRequestConfig): Promise<T> =>
  (await api.delete<Envelope<T>>(url, config)).data.data;

/** A file the API serves as it is (the ledger CSV): not wrapped in { data }. */
export async function getFile(url: string, params?: Params): Promise<{ blob: Blob; filename: string | null }> {
  const res = await api.get<Blob>(url, { params: clean(params), responseType: "blob" });
  const name = /filename="?([^";]+)"?/i.exec(String(res.headers["content-disposition"] ?? ""))?.[1] ?? null;
  return { blob: res.data, filename: name };
}
