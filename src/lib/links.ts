/**
 * Addresses of pages about one record. The app is exported as static files, so the record's id
 * travels in the query string rather than the path (there is no server to build /jobs/<id>).
 */
const q = (id: string) => encodeURIComponent(id);

export const jobHref = (id: string) => `/jobs/view?id=${q(id)}`;
export const shootHref = (id: string) => `/m/shoot?id=${q(id)}`;
export const reelmakerHref = (id: string) => `/team/view?id=${q(id)}`;
export const clientHref = (id: string) => `/clients/view?id=${q(id)}`;
export const newJobHref = (clientId: string) => `/jobs/new?client=${q(clientId)}`;
export const editJobHref = (jobId: string) => `/jobs/edit?id=${q(jobId)}`;
export const receiptHref = (id: string) => `/payments/receipt?id=${q(id)}`;

/** Notices saved before the static app used the old /m/shoots/<id> and /jobs/<id> shapes. */
export function appLink(link: string): string {
  const shoot = /^\/m\/shoots\/([0-9a-f-]{36})\/?$/i.exec(link);
  if (shoot) return shootHref(shoot[1]);
  const job = /^\/jobs\/([0-9a-f-]{36})\/?$/i.exec(link);
  if (job) return jobHref(job[1]);
  return link;
}

/** Path without a trailing slash (the static export serves /jobs/ for /jobs). */
export const cleanPath = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

export const UUID = /^[0-9a-f-]{36}$/i;

/**
 * Where to go after signing in. Only same-site paths are allowed, so a crafted
 * `/login?next=https://evil.example` link cannot bounce someone to another site.
 */
export function safeNext(next: string | null | undefined): string {
  if (!next || typeof next !== "string") return "/";
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\") || /[\r\n\t]/.test(next)) return "/";
  return next.startsWith("/login") ? "/" : next;
}
