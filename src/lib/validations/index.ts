import type { ZodError } from "zod";

/** The first problem in a failed Zod parse, as a sentence to show next to the form. */
export const issueMessage = (error: ZodError): string => error.issues[0]?.message ?? "Check the form and try again.";

/** The first message for each field of a failed parse, to show under that field. */
export const fieldErrors = (error: ZodError): Record<string, string> =>
  Object.fromEntries([...error.issues].reverse().map((i) => [String(i.path[0] ?? ""), i.message]));
