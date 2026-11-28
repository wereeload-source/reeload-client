import type { QueryClient, QueryKey } from "@tanstack/react-query";

/** Marks every listed cache key stale so what is on screen reloads. Keys always come from queryKeys. */
export function invalidate(queryClient: QueryClient, ...keys: QueryKey[]): Promise<unknown> {
  return Promise.all(keys.map((queryKey) => queryClient.invalidateQueries({ queryKey })));
}
