const id = (value: string) => encodeURIComponent(value);

/** Every backend path in one place. Paths that take an id are functions. */
export const endpoints = {
  auth: {
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    me: "/auth/me",
    password: "/auth/password",
  },
  dashboard: "/dashboard",
  jobs: {
    base: "/jobs",
    byId: (jobId: string) => `/jobs/${id(jobId)}`,
    advance: (jobId: string) => `/jobs/${id(jobId)}/advance`,
    confirm: (jobId: string) => `/jobs/${id(jobId)}/confirm`,
    reschedule: (jobId: string) => `/jobs/${id(jobId)}/reschedule`,
    priceChanges: (jobId: string) => `/jobs/${id(jobId)}/price-changes`,
    release: (jobId: string) => `/jobs/${id(jobId)}/release`,
    sendBack: (jobId: string) => `/jobs/${id(jobId)}/send-back`,
    extraTime: (jobId: string) => `/jobs/${id(jobId)}/extra-time`,
    checkin: (jobId: string) => `/jobs/${id(jobId)}/checkin`,
    checkinRelease: (jobId: string) => `/jobs/${id(jobId)}/checkin/release`,
    payments: (jobId: string) => `/jobs/${id(jobId)}/payments`,
    uploads: (jobId: string) => `/jobs/${id(jobId)}/uploads`,
    shareLinks: (jobId: string) => `/jobs/${id(jobId)}/share-links`,
    candidates: (jobId: string) => `/jobs/${id(jobId)}/candidates`,
    assign: (jobId: string) => `/jobs/${id(jobId)}/assign`,
  },
  assign: { queue: "/assign/queue", leave: "/leave", leaveById: (leaveId: string) => `/leave/${id(leaveId)}` },
  reelmakers: "/reelmakers",
  hours: "/hours",
  review: { base: "/review", checkinsPending: "/checkins/pending" },
  extraTime: { base: "/extra-time", decision: (extraId: string) => `/extra-time/${id(extraId)}/decision` },
  payments: { ledger: "/ledger", ledgerCsv: "/ledger.csv", receipt: (paymentId: string) => `/payments/${id(paymentId)}/receipt` },
  priceChanges: { base: "/price-changes", decision: (changeId: string) => `/price-changes/${id(changeId)}/decision` },
  contacts: "/contacts",
  users: {
    base: "/users",
    byId: (userId: string) => `/users/${id(userId)}`,
    password: (userId: string) => `/users/${id(userId)}/password`,
  },
  settings: { base: "/settings", byKey: (key: string) => `/settings/${id(key)}` },
  shoots: {
    base: "/me/shoots",
    byId: (jobId: string) => `/me/shoots/${id(jobId)}`,
    respond: (jobId: string) => `/me/shoots/${id(jobId)}/respond`,
    dropOut: (jobId: string) => `/me/shoots/${id(jobId)}/drop-out`,
    checkin: (jobId: string) => `/me/shoots/${id(jobId)}/checkin`,
    checkinStart: (jobId: string) => `/me/shoots/${id(jobId)}/checkin/start`,
    checkinVerify: (jobId: string) => `/me/shoots/${id(jobId)}/checkin/verify`,
    checkinComplete: (jobId: string) => `/me/shoots/${id(jobId)}/checkin/complete`,
  },
  uploads: {
    base: "/uploads",
    proof: "/uploads/proof",
    signPart: (uploadId: string) => `/uploads/${id(uploadId)}/sign-part`,
    complete: (uploadId: string) => `/uploads/${id(uploadId)}/complete`,
    download: (uploadId: string) => `/uploads/${id(uploadId)}/download`,
  },
  shareLinks: { revoke: (linkId: string) => `/share-links/${id(linkId)}/revoke` },
  publicShare: (token: string) => `/public/share/${id(token)}`,
  notifications: {
    base: "/notifications",
    readAll: "/notifications/read-all",
    read: (noticeId: string) => `/notifications/${id(noticeId)}/read`,
  },
} as const;

/** Auth routes that must never trigger a refresh-and-retry on a 401 (a wrong password is a 401 too). */
export const NO_REFRESH_PATHS: readonly string[] = [endpoints.auth.login, endpoints.auth.refresh, endpoints.auth.logout];
