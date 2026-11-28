"use client";
import { Suspense } from "react";
import { FullPageSpinner, SessionGate } from "@/components/auth/session-gate";

/** The reelmaker phone app: the access gate and a phone-width column. Installable to the home screen. */
export function ReelmakerShell({ children }: { children: React.ReactNode }) {
  return (
    <SessionGate area="reelmaker">
      <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col bg-bg">
        <Suspense fallback={<FullPageSpinner />}>{children}</Suspense>
      </div>
    </SessionGate>
  );
}
