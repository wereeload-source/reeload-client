/** Label and value rows, the label in a narrow grey column. Empty values show a dash. */
export function Details({ items }: { items: ({ label: string; value: React.ReactNode } | false | null | undefined)[] }) {
  return (
    <dl className="m-0 grid grid-cols-[minmax(110px,160px)_1fr] gap-x-4 gap-y-3 text-[13px] leading-5 max-sm:grid-cols-1 max-sm:gap-y-1">
      {items.map(
        (item) =>
          item && (
            <div key={item.label} className="contents">
              <dt className="text-mute">{item.label}</dt>
              <dd className="m-0 min-w-0 break-words text-ink max-sm:mb-2">{item.value || <span className="text-mute">—</span>}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
