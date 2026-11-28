"use client";
import { Spinner } from "@heroui/react";
import { useSyncExternalStore } from "react";
import { Brand } from "@/components/shared/brand";
import { usePublicShare } from "@/hooks/public/download/use-public-share";
import { ClientApiError } from "@/lib/api/client";
import { shareProblem } from "@/lib/public/share";
import { ShareFiles, ShareProblem } from "./share-files";

const onHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** The token after the # (null until the static page has run in the browser). It never reaches the web host's logs. */
const useHashToken = () =>
  useSyncExternalStore(
    onHash,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => null,
  );

/** Public client download page from the mockup: /d/#<token>. No sign-in: the token in the address is the key. */
export function DownloadScreen() {
  const token = useHashToken();
  const share = usePublicShare(token);
  const problem = share.error
    ? shareProblem(share.error instanceof ClientApiError ? share.error.status : 0)
    : token === ""
      ? shareProblem(404)
      : null;

  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col bg-paper">
      <header className="flex flex-none items-center border-b border-line px-5 py-[18px]">
        <Brand small onLight />
      </header>
      {problem ? (
        <ShareProblem message={problem.message} expired={problem.expired} />
      ) : share.data ? (
        <ShareFiles data={share.data} />
      ) : (
        <div className="grid flex-1 place-items-center">
          <Spinner aria-label="Loading your files" />
        </div>
      )}
    </div>
  );
}
