import axios, { type AxiosAdapter, AxiosError, type InternalAxiosRequestConfig } from "axios";

type Call = { method: string; url: string; credentials: boolean | undefined };
const calls: Call[] = [];
/** url -> answers in order (the last one repeats). */
let script: Record<string, { status: number; body?: unknown }[]> = {};
let delayMs = 0;

const adapter: AxiosAdapter = async (config: InternalAxiosRequestConfig) => {
  const url = config.url ?? "";
  calls.push({ method: (config.method ?? "get").toUpperCase(), url, credentials: config.withCredentials });
  if (delayMs) await new Promise((r) => setTimeout(r, delayMs));
  const queue = script[url];
  if (!queue) throw new AxiosError("Network Error", "ERR_NETWORK", config);
  const step = queue.length > 1 ? queue.shift()! : queue[0];
  const response = { data: step.body ?? { data: null }, status: step.status, statusText: "", headers: {}, config };
  if (step.status >= 400) throw new AxiosError(`Request failed ${step.status}`, "ERR_BAD_REQUEST", config, null, response);
  return response;
};

// Every axios instance the client creates copies these defaults when the module loads.
axios.defaults.adapter = adapter;
const { api, ClientApiError, isPublicPath, refreshSession } = await import("./client");
const { get, post } = await import("./helpers");

const replace = vi.fn();
beforeEach(() => {
  calls.length = 0;
  script = {};
  delayMs = 0;
  replace.mockClear();
  window.localStorage.clear();
  Object.defineProperty(navigator, "locks", { value: undefined, configurable: true });
  Object.defineProperty(window, "location", {
    value: { ...window.location, replace, pathname: "/jobs/", search: "?s=paid" },
    configurable: true,
  });
});

describe("public pages", () => {
  it("are matched by whole path segments, so /dashboard is not the download page", () => {
    expect(isPublicPath("/login/")).toBe(true);
    expect(isPublicPath("/d/")).toBe(true);
    expect(isPublicPath("/d")).toBe(true);
    expect(isPublicPath("/dashboard/")).toBe(false);
    expect(isPublicPath("/jobs/view/")).toBe(false);
  });
});

describe("cookie sign-in", () => {
  it("sends the cookies on every call and never an Authorization header", async () => {
    script["/jobs"] = [{ status: 200, body: { data: [1] } }];
    await get("/jobs");
    expect(calls[0].credentials).toBe(true);
    expect(api.defaults.headers.common.Authorization).toBeUndefined();
  });
});

describe("helpers", () => {
  it("unwrap { data } and drop empty parameters", async () => {
    script["/jobs"] = [{ status: 200, body: { data: { items: [], total: 0 } } }];
    await expect(get("/jobs", { q: "", status: undefined, limit: 5 })).resolves.toEqual({ items: [], total: 0 });
    script["/users"] = [{ status: 200, body: { data: { id: "u1" } } }];
    await expect(post("/users", { a: 1 })).resolves.toEqual({ id: "u1" });
  });
});

describe("errors", () => {
  it("carry the server's message, joining a list of messages", async () => {
    script["/assign"] = [{ status: 409, body: { statusCode: 409, message: ["Ravi is busy", "pick another"] } }];
    await expect(post("/assign")).rejects.toMatchObject({ name: "ClientApiError", status: 409, message: "Ravi is busy. pick another" });
  });
  it("say the connection dropped when the call never arrived", async () => {
    await expect(get("/nowhere")).rejects.toMatchObject({ status: 0, message: expect.stringContaining("Connection dropped") });
  });
});

describe("401 handling", () => {
  it("refreshes once, then repeats the request once", async () => {
    script["/jobs"] = [
      { status: 401, body: { message: "Please sign in again" } },
      { status: 200, body: { data: ["ok"] } },
    ];
    script["/auth/refresh"] = [{ status: 200, body: { data: { message: "Token refreshed successfully" } } }];
    await expect(get("/jobs")).resolves.toEqual(["ok"]);
    expect(calls.map((c) => `${c.method} ${c.url}`)).toEqual(["GET /jobs", "POST /auth/refresh", "GET /jobs"]);
    expect(calls[1].credentials).toBe(true);
  });

  it("shares one refresh between calls that fail together (a refresh token works once)", async () => {
    script["/jobs"] = [{ status: 401 }, { status: 200, body: { data: "a" } }];
    script["/users"] = [{ status: 401 }, { status: 200, body: { data: "b" } }];
    script["/auth/refresh"] = [{ status: 200, body: { data: {} } }];
    delayMs = 5;
    const out = await Promise.all([get("/jobs"), get("/users")]);
    expect(out).toEqual(["a", "b"]);
    expect(calls.filter((c) => c.url === "/auth/refresh")).toHaveLength(1);
  });

  it("skips its own refresh when another tab refreshed after the request left", async () => {
    script["/jobs"] = [{ status: 401 }, { status: 200, body: { data: "ok" } }];
    // A refresh stamped later than the request started: the cookies are already new.
    window.localStorage.setItem("reeload.refreshed-at", String(Date.now() + 60_000));
    await expect(get("/jobs")).resolves.toBe("ok");
    expect(calls.some((c) => c.url === "/auth/refresh")).toBe(false);
  });

  it("sends the browser to /login with the page it was on when the refresh fails", async () => {
    script["/jobs"] = [{ status: 401 }];
    script["/auth/refresh"] = [{ status: 401, body: { message: "Refresh token not found" } }];
    await expect(get("/jobs")).rejects.toBeInstanceOf(ClientApiError);
    expect(replace).toHaveBeenCalledWith("/login/?next=%2Fjobs%2F%3Fs%3Dpaid");
  });

  it("does not try to refresh a failed sign-in (a wrong password is a 401 too)", async () => {
    script["/auth/login"] = [{ status: 401, body: { message: "Invalid credentials" } }];
    await expect(post("/auth/login", {})).rejects.toMatchObject({ status: 401, message: "Invalid credentials" });
    expect(calls.map((c) => c.url)).toEqual(["/auth/login"]);
  });

  it("refreshSession reports failure without throwing", async () => {
    script["/auth/refresh"] = [{ status: 401 }];
    await expect(refreshSession(Date.now())).resolves.toBe(false);
  });
});
