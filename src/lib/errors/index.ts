import { ClientApiError } from "@/lib/api/client";

/** The one place that turns any failure into the sentence a person sees (in a toast or an alert). */
export function formatErrorMessage(error: unknown): string {
  if (error instanceof ClientApiError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong. Try again.";
}

/** True when the API said the record does not exist, is not this person's, or the id was malformed. */
export function isMissing(error: unknown): boolean {
  return error instanceof ClientApiError && [400, 403, 404].includes(error.status);
}
