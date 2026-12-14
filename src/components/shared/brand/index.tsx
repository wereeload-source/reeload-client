/** The Reeload wordmark, in the design's display face. */
export function Brand({ small, onLight }: { small?: boolean; onLight?: boolean }) {
  return (
    <div className={`font-brand leading-none ${small ? "text-2xl" : "text-[28px]"} ${onLight ? "text-brand" : "text-[#ececee]"}`}>
      Reeload
    </div>
  );
}
