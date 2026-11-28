"use client";
import { useCallback } from "react";
import { useLogout } from "./use-logout";

/**
 * Ends the session on the API, drops everything loaded for this person, and loads the sign-in page
 * fresh so nothing from the last person stays in the tab.
 */
export function useSignOut() {
  const { mutateAsync } = useLogout();
  return useCallback(async () => {
    await mutateAsync().catch(() => undefined);
    window.location.replace("/login/");
  }, [mutateAsync]);
}
