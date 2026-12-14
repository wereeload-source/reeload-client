import type { Params } from "./helpers";

type Filters = Params | undefined;

const auth = ["auth"] as const;
const dashboard = ["dashboard"] as const;
const jobs = ["jobs"] as const;
const assign = ["assign"] as const;
const review = ["review"] as const;
const payments = ["payments"] as const;
const priceChanges = ["price-changes"] as const;
const contacts = ["contacts"] as const;
const hours = ["hours"] as const;
const clients = ["clients"] as const;
const users = ["users"] as const;
const settings = ["settings"] as const;
const shoots = ["shoots"] as const;
const notifications = ["notifications"] as const;
const shares = ["shares"] as const;

/** Every cache key. Each domain follows all → lists() → list(filters) → details() → detail(id). */
export const queryKeys = {
  auth: { all: auth, me: () => [...auth, "me"] as const },
  dashboard: { all: dashboard, overview: () => [...dashboard, "overview"] as const },
  jobs: {
    all: jobs,
    lists: () => [...jobs, "list"] as const,
    list: (filters: Filters) => [...jobs, "list", filters] as const,
    details: () => [...jobs, "detail"] as const,
    detail: (jobId: string) => [...jobs, "detail", jobId] as const,
    counts: () => [...jobs, "list", "counts"] as const,
    activity: (jobId: string) => [...jobs, "detail", jobId, "activity"] as const,
    payments: (jobId: string) => [...jobs, "detail", jobId, "payments"] as const,
    uploads: (jobId: string) => [...jobs, "detail", jobId, "uploads"] as const,
    shareLinks: (jobId: string) => [...jobs, "detail", jobId, "share-links"] as const,
    checkin: (jobId: string) => [...jobs, "detail", jobId, "checkin"] as const,
    candidates: (jobId: string) => [...jobs, "detail", jobId, "candidates"] as const,
    calendar: (filters: Filters) => [...jobs, "calendar", filters] as const,
  },
  assign: {
    all: assign,
    queue: (filters?: Filters) => (filters ? ([...assign, "queue", filters] as const) : ([...assign, "queue"] as const)),
    leave: (filters?: Filters) => (filters ? ([...assign, "leave", filters] as const) : ([...assign, "leave"] as const)),
    reelmakers: (filters?: Filters) => [...assign, "reelmakers", filters] as const,
  },
  review: {
    all: review,
    lists: () => [...review, "list"] as const,
    list: (filters?: Filters) => (filters ? ([...review, "list", filters] as const) : ([...review, "list"] as const)),
    checkins: () => [...review, "checkins"] as const,
    extraTime: (filters?: Filters) => [...review, "extra-time", filters] as const,
  },
  payments: {
    all: payments,
    lists: () => [...payments, "list"] as const,
    list: (filters: Filters) => [...payments, "list", filters] as const,
    details: () => [...payments, "detail"] as const,
    detail: (jobId: string) => [...payments, "detail", jobId] as const,
    receipt: (paymentId: string) => [...payments, "receipt", paymentId] as const,
  },
  priceChanges: { all: priceChanges, list: (filters: Filters) => [...priceChanges, "list", filters] as const },
  contacts: {
    all: contacts,
    lists: () => [...contacts, "list"] as const,
    list: (filters: Filters) => [...contacts, "list", filters] as const,
  },
  clients: {
    all: clients,
    list: (filters: Filters) => [...clients, "list", filters] as const,
    detail: (clientId: string) => [...clients, "detail", clientId] as const,
    lookup: (phone: string) => [...clients, "lookup", phone] as const,
  },
  hours: {
    all: hours,
    list: (filters: Filters) => [...hours, "list", filters] as const,
    detail: (reelmakerId: string, filters: Filters) => [...hours, "detail", reelmakerId, filters] as const,
  },
  users: { all: users, lists: () => [...users, "list"] as const, list: () => [...users, "list"] as const },
  settings: { all: settings, list: () => [...settings, "list"] as const },
  shoots: {
    all: shoots,
    lists: () => [...shoots, "list"] as const,
    list: (filters: Filters) => [...shoots, "list", filters] as const,
    details: () => [...shoots, "detail"] as const,
    detail: (jobId: string) => [...shoots, "detail", jobId] as const,
    checkin: (jobId: string) => [...shoots, "detail", jobId, "checkin"] as const,
  },
  notifications: {
    all: notifications,
    unread: () => [...notifications, "unread"] as const,
    list: (filters: Filters) => [...notifications, "list", filters] as const,
  },
  shares: { all: shares, detail: (token: string) => [...shares, "detail", token] as const },
} as const;
