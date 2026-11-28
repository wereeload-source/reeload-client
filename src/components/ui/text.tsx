import { Avatar } from "./avatar";

/** A bold first line with a small grey line under it (client + city, name + email). */
export function TwoLine({ title, sub, mono }: { title: React.ReactNode; sub?: React.ReactNode; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <div className="font-semibold">{title}</div>
      {sub && <div className={`text-xs text-mute ${mono ? "font-mono" : ""}`}>{sub}</div>}
    </div>
  );
}

/** An avatar beside a two-line name. */
export function Person({ name, sub }: { name: string; sub?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <Avatar name={name} />
      <TwoLine title={name} sub={sub} />
    </div>
  );
}

/** A small grey note under a section or at the foot of a page. */
export function Note({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`m-0 text-[13px] leading-normal text-mute ${className}`}>{children}</p>;
}

/** A grey dash for a missing value. */
export function Dash() {
  return <span className="text-mute">—</span>;
}
