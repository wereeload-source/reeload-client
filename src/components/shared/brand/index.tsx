import { Play } from "lucide-react";

/** The Reeload mark from the mockups: an accent square with a play triangle, and the name (left out for the icon rail). */
export function Brand({ small, onLight, markOnly }: { small?: boolean; onLight?: boolean; markOnly?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${small || markOnly ? "" : "px-2"}`}>
      <div className={`flex flex-none items-center justify-center rounded-lg bg-rec ${small ? "size-[30px]" : "size-8"}`}>
        <Play aria-hidden className={small ? "size-4" : "size-[18px]"} color="#fff" strokeWidth={2} strokeLinejoin="round" />
      </div>
      <span
        className={`font-display font-bold tracking-tight ${small ? "text-[19px]" : "text-xl"} ${onLight ? "text-ink" : "text-sideink"} ${markOnly ? "sr-only" : ""}`}
      >
        Reeload
      </span>
    </div>
  );
}
