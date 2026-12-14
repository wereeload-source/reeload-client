export const PAGE_SIZES = ["10", "20", "50"] as const;

/** The page numbers to show: the ends, the current one and its neighbours, with gaps marked "gap". */
export function pageNumbers(current: number, last: number): (number | "gap")[] {
  const keep = [...new Set([1, 2, current - 1, current, current + 1, last - 1, last])]
    .filter((n) => n >= 1 && n <= last)
    .sort((a, b) => a - b);
  return keep.flatMap((n, i) => {
    const before = keep[i - 1];
    if (before === undefined || n - before === 1) return [n];
    // A gap of a single page is shorter to show than to hide.
    return n - before === 2 ? [n - 1, n] : ["gap" as const, n];
  });
}
