import { PageLoader } from "@/components/shared/reeload-loader";

/** Shown at once when moving between console pages, while the next page loads. */
export default function Loading() {
  return <PageLoader />;
}
