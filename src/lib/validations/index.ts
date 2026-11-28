import type { ZodError } from "zod";

/** The first problem in a failed Zod parse, as a sentence to show next to the form. */
export const issueMessage = (error: ZodError): string => error.issues[0]?.message ?? "Check the form and try again.";
