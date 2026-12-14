/** The ReelOps wordmark, in the design's display face. `markOnly` is the folded sidebar's single letter. */
export function Brand({ small, onLight, markOnly }: { small?: boolean; onLight?: boolean; markOnly?: boolean }) {
  return (
    <div className={`font-brand leading-none ${small ? "text-2xl" : "text-[28px]"} ${onLight ? "text-brand" : "text-[#ececee]"}`}>
      {markOnly ? (
        <>
          <span aria-hidden>R</span>
          <span className="sr-only">ReelOps</span>
        </>
      ) : (
        "ReelOps"
      )}
    </div>
  );
}
