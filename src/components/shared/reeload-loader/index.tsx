import Image from "next/image";

/**
 * The logo is 551 x 120. It is cut in three (public/brand): "Reel" (the first 272 columns), "ad" (from column
 * 383) and the O on its own 140 x 140 square, centred on the ring at x 327, y 64 so it turns in place.
 */
const W = 551;
const H = 120;
const O = { left: 257, top: -6, size: 140 };
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

/**
 * The Reeload logo as the loading sign: "Reel" and "ad" stay still while the O, a circular arrow, turns.
 * With reduced motion the O fades in and out instead of turning.
 */
export function ReeloadLoader({ height = 32, label = "Loading" }: { height?: number; label?: string }) {
  return (
    <div role="status" aria-label={label} aria-busy="true" className="relative shrink-0" style={{ height, width: (height * W) / H }}>
      <Image src="/brand/reeload-reel.png" alt="" width={272} height={H} loading="eager" className="absolute top-0 left-0 h-full w-auto" />
      <span
        className="absolute motion-safe:animate-spin motion-reduce:animate-pulse"
        style={{ left: pct(O.left, W), top: pct(O.top, H), width: pct(O.size, W), height: pct(O.size, H), animationDuration: "1.1s" }}
      >
        <Image src="/brand/reeload-o.png" alt="" fill sizes={`${Math.ceil((height * O.size) / H)}px`} loading="eager" />
      </span>
      <Image
        src="/brand/reeload-ad.png"
        alt=""
        width={W - 383}
        height={H}
        loading="eager"
        className="absolute top-0 right-0 h-full w-auto"
      />
    </div>
  );
}

/** A page's content while it loads: the logo loader in the middle of the space the page will fill. */
export function PageLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div className="grid min-h-[45vh] place-items-center">
      <ReeloadLoader height={30} label={label} />
    </div>
  );
}
