"use client";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect } from "react";
import { SetPassword } from "@/components/auth/set-password";
import { ReeloadLoader } from "@/components/shared/reeload-loader";
import { useCurrentUser } from "@/hooks/auth/session/use-current-user";
import { ClientApiError } from "@/lib/api/client";
import { cleanPath } from "@/lib/links";
import { homeFor, mayOpenPath } from "@/lib/nav";
import type { Profile } from "@/lib/types";

const MeContext = createContext<Profile | null>(null);

/** The signed-in person. Only for components inside a SessionGate. */
export function useMe(): Profile {
  const me = useContext(MeContext);
  if (!me) throw new Error("useMe must be used inside <SessionGate>");
  return me;
}

/** The whole screen while the app starts or checks who is signed in: the Reeload logo with its O turning. */
export function FullPageSpinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-bg">
      <ReeloadLoader height={40} label={label} />
    </div>
  );
}

/** Where this person may not be: the office console for reelmakers, the phone app for everyone else, or a page outside their menu. */
function redirectFor(me: Profile, area: "office" | "reelmaker", path: string): string | null {
  if (area === "office" && me.role === "reelmaker") return "/m";
  if (area === "reelmaker" && me.role !== "reelmaker") return homeFor(me.role);
  if (area === "office" && !mayOpenPath(me.role, path)) return homeFor(me.role);
  return null;
}

/**
 * Loads the signed-in person (GET /auth/me) before anything else shows, and sends them home if this
 * area or page is not theirs. A missing or ended session is sent to /login by the API client. This
 * only shapes the screens: the API checks every call itself.
 */
export function SessionGate({ area, children }: { area: "office" | "reelmaker"; children: React.ReactNode }) {
  const { data: me, error } = useCurrentUser();
  const path = cleanPath(usePathname());
  const router = useRouter();
  const away = me ? redirectFor(me, area, path) : null;

  useEffect(() => {
    if (away) router.replace(away);
  }, [away, router]);

  if (error && !(error instanceof ClientApiError && error.status === 401)) {
    return (
      <div className="grid min-h-dvh place-items-center bg-bg p-6 text-center text-sm text-mute">
        <div>
          <p className="m-0 font-semibold text-ink">Cannot reach Reeload right now.</p>
          <p className="m-0 mt-1">{error.message}</p>
        </div>
      </div>
    );
  }
  if (!me || away) return <FullPageSpinner />;
  if (me.must_reset) return <SetPassword name={me.full_name} />;
  return <MeContext.Provider value={me}>{children}</MeContext.Provider>;
}
