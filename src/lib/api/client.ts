import axios, { type AxiosError } from "axios";
import { API_URL } from "@/lib/config";
import { endpoints, NO_REFRESH_PATHS } from "./endpoints";

declare module "axios" {
  interface AxiosRequestConfig {
    /** Set by the 401 handler so a request is retried at most once. */
    _retried?: boolean;
    /** When the request left, to tell whether a refresh already happened since. */
    _startedAt?: number;
  }
}

/** An API failure with the server's plain message and the HTTP status (0 when the call never arrived). */
export class ClientApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ClientApiError";
  }
}

const settings = { baseURL: API_URL, withCredentials: true, headers: { "Content-Type": "application/json" } };

/** The API client. Sign-in is two httpOnly cookies, so there is no token to attach: `withCredentials` is enough. */
export const api = axios.create(settings);

/** A second instance with no interceptors, used only to call /auth/refresh. */
const bare = axios.create(settings);

/** The API answers { statusCode, message } where message is text or a list of texts. */
function messageOf(data: unknown, status: number): string {
  const m = (data as { message?: unknown } | null)?.message;
  if (Array.isArray(m)) return m.join(". ");
  return typeof m === "string" && m ? m : `Request failed (${status})`;
}

/** Pages that work without a sign-in: a failed refresh there must not bounce the visitor to /login. */
const PUBLIC_PATHS = ["/login", "/d"];

/** Whole path segments only: "/d" is the download page, "/dashboard" is not. */
export const isPublicPath = (pathname: string): boolean => {
  const path = pathname.replace(/\/+$/, "");
  return PUBLIC_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
};

let leaving = false;
/** Sends the browser to the sign-in page once, remembering where it was. */
export function goToLogin(): void {
  if (typeof window === "undefined" || leaving || isPublicPath(window.location.pathname)) return;
  leaving = true;
  const here = window.location.pathname + window.location.search;
  window.location.replace(`/login/?${new URLSearchParams({ next: here })}`);
}

const LOCK = "reeload-refresh";
/** When any tab of this browser last refreshed the session (a time, not a token). */
const STAMP = "reeload.refreshed-at";

const stamp = (): number => {
  try {
    return Number(window.localStorage.getItem(STAMP) ?? 0);
  } catch {
    return 0;
  }
};

let refreshing: Promise<boolean> | null = null;

/**
 * Swaps the refresh cookie for new cookies. Calls made together share one refresh, and tabs take
 * turns (Web Locks): each refresh token works once, so two refreshes at the same moment would end the
 * sign-in. A tab that waited for the lock skips its refresh when another one already happened.
 */
export function refreshSession(startedAt: number): Promise<boolean> {
  refreshing ??= (async () => {
    const run = async (): Promise<boolean> => {
      if (stamp() > startedAt) return true;
      try {
        await bare.post(endpoints.auth.refresh, {});
        try {
          window.localStorage.setItem(STAMP, String(Date.now()));
        } catch {
          // Private mode: tabs just cannot see each other's refreshes.
        }
        return true;
      } catch {
        return false;
      }
    };
    return typeof navigator !== "undefined" && navigator.locks ? navigator.locks.request(LOCK, run) : run();
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

api.interceptors.request.use((config) => {
  config._startedAt = Date.now();
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config;
    const status = error.response?.status ?? 0;

    // The access cookie ran out (15 minutes): refresh once, then repeat the request once.
    if (status === 401 && config && !config._retried && !NO_REFRESH_PATHS.includes(config.url ?? "")) {
      config._retried = true;
      if (await refreshSession(config._startedAt ?? Date.now())) return api.request(config);
      goToLogin();
    }

    if (!error.response) throw new ClientApiError(0, "Connection dropped. Check your internet and try again.");
    let body: unknown = error.response.data;
    // A failed file download comes back as a Blob: read the server's message out of it.
    if (typeof Blob !== "undefined" && body instanceof Blob)
      body = await body
        .text()
        .then((t) => JSON.parse(t) as unknown)
        .catch(() => null);
    throw new ClientApiError(status, messageOf(body, status));
  },
);
