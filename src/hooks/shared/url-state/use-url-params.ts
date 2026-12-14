"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/**
 * The screen's query string, and a way to change some of it. An empty value removes the key.
 * Changing anything but the page goes back to the first page.
 */
export function useUrlParams() {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const set = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    if (!("page" in changes)) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    router.push(next.size ? `${path}?${next}` : path);
  };
  return { params, set };
}
