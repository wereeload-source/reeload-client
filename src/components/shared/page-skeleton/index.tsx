import { Skeleton } from "@heroui/react";

/** One card's worth of grey, for a section that loads on its own. */
export function PanelSkeleton({ height = "h-44" }: { height?: string }) {
  return <Skeleton role="status" aria-busy="true" aria-label="Loading" className={`${height} min-w-0 flex-[1_1_300px] rounded-lg`} />;
}
