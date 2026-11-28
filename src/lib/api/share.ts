import type { PublicShare } from "@/lib/types";
import { endpoints } from "./endpoints";
import { get } from "./helpers";

/** The client's download page: no sign-in, the token in the link is the key. */
export const getPublicShare = (token: string) => get<PublicShare>(endpoints.publicShare(token));
