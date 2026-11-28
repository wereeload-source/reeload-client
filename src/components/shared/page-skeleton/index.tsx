import { Skeleton } from "@heroui/react";

/** Grey blocks in the shape of a console page, shown while its data loads. */
export function PageSkeleton() {
  return (
    <div className="flex flex-col gap-4" role="status" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-8 w-56 rounded-lg" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 rounded-[10px]" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-[10px]" />
    </div>
  );
}

/** One card's worth of grey, for a section that loads on its own. */
export function PanelSkeleton({ height = "h-44" }: { height?: string }) {
  return <Skeleton role="status" aria-busy="true" aria-label="Loading" className={`${height} min-w-0 flex-[1_1_300px] rounded-[14px]`} />;
}
