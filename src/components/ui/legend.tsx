import { TONE_DOT, type Tone } from "./tone";

/** What the colours mean, as a row of dots. */
export function Legend({ items }: { items: { tone: Tone; label: string }[] }) {
  return (
    <ul aria-label="Colour key" className="m-0 flex list-none flex-wrap items-center gap-x-4 gap-y-1 p-0 text-xs text-mute2">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span aria-hidden className={`size-2 rounded-full ${TONE_DOT[item.tone]}`} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
