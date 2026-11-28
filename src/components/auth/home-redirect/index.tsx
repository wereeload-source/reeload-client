"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FullPageSpinner } from "@/components/auth/session-gate";
import { useCurrentUser } from "@/hooks/auth/session/use-current-user";
import { homeFor } from "@/lib/nav";

/** "/" sends each person to their own home page (the API client sends signed-out visitors to /login). */
export function HomeRedirect() {
  const { data: me } = useCurrentUser();
  const router = useRouter();
  useEffect(() => {
    if (me) router.replace(homeFor(me.role));
  }, [me, router]);
  return <FullPageSpinner />;
}
