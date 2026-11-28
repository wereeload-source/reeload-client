/** Labelled facts in a grid (When / Where / On-site contact). */
export function Facts({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5 text-sm">
      {items.map((f) => (
        <div key={f.label}>
          <dt className="text-xs font-semibold text-mute">{f.label}</dt>
          <dd className="m-0 mt-0.5">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Label and amount pairs with an optional ruled total line (money breakdowns). */
export function Ledger({
  rows,
  total,
}: {
  rows: { label: string; value: React.ReactNode; className?: string }[];
  total?: { label: string; value: React.ReactNode };
}) {
  return (
    <dl className="m-0 grid grid-cols-[1fr_auto] gap-x-3 gap-y-2.5 text-sm">
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <dt className="text-mute">{r.label}</dt>
          <dd className={`m-0 font-mono ${r.className ?? ""}`}>{r.value}</dd>
        </div>
      ))}
      {total && (
        <div className="contents">
          <dt className="border-t border-line2 pt-2.5 font-semibold">{total.label}</dt>
          <dd className="m-0 border-t border-line2 pt-2.5 font-mono font-semibold">{total.value}</dd>
        </div>
      )}
    </dl>
  );
}
