import { z } from "zod";

/** Why a reelmaker cannot do a shoot (declining a request, or giving a shoot back). */
export const reasonSchema = z.object({ reason: z.string().trim().min(3, "Give a reason").max(300) });
