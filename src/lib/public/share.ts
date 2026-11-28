/** What the client sees when a download link does not open, by the API's answer. */
export function shareProblem(status: number): { message: string; expired: boolean } {
  if (status === 410) return { message: "This link has expired", expired: true };
  if (status === 429) return { message: "Too many tries. Wait a minute and reload.", expired: false };
  if (status === 0 || status >= 500) return { message: "We could not load your files right now. Try again in a moment.", expired: false };
  return { message: "This link is not valid", expired: false };
}
