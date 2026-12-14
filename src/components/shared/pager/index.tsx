"use client";
import { Pagination } from "@heroui/react";
import { FilterSelect } from "@/components/shared/filter-select";
import { useUrlParams } from "@/hooks/shared/url-state/use-url-params";
import { PAGE_SIZES, pageNumbers } from "@/lib/pages";

/** "Showing 1–10 of 248", rows per page and the page numbers. The page and size live in the URL. */
export function Pager({ page, size, total, noun }: { page: number; size: number; total: number; noun: string }) {
  const { set } = useUrlParams();
  const last = Math.max(1, Math.ceil(total / size));
  if (!total) return null;
  const go = (n: number) => set({ page: n === 1 ? "" : String(n) });

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-mute">
      <div className="flex flex-wrap items-center gap-3">
        <span>
          Showing {Math.min((page - 1) * size + 1, total)}–{Math.min(page * size, total)} of {total} {noun}
        </span>
        <FilterSelect label="Rows per page" param="rows" value={String(size)} options={PAGE_SIZES.map((s) => ({ id: s, label: s }))} />
      </div>
      {last > 1 && (
        <Pagination aria-label="Pages" size="sm" className="w-auto">
          <Pagination.Content>
            <Pagination.Item>
              <Pagination.Previous isDisabled={page <= 1} onPress={() => go(page - 1)}>
                <Pagination.PreviousIcon />
                Previous
              </Pagination.Previous>
            </Pagination.Item>
            {pageNumbers(page, last).map((n, i) => (
              <Pagination.Item key={n === "gap" ? `gap-${i}` : n}>
                {n === "gap" ? (
                  <Pagination.Ellipsis />
                ) : (
                  <Pagination.Link isActive={n === page} onPress={() => go(n)}>
                    {n}
                  </Pagination.Link>
                )}
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next isDisabled={page >= last} onPress={() => go(page + 1)}>
                Next
                <Pagination.NextIcon />
              </Pagination.Next>
            </Pagination.Item>
          </Pagination.Content>
        </Pagination>
      )}
    </div>
  );
}
