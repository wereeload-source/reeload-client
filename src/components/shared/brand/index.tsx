import Image from "next/image";

/** The logo is 551 x 120: width for a given height. */
const ratio = 551 / 120;

/** The Reeload logo: white on the navy sidebar, navy (`onLight`) on white and grey pages. */
export function Brand({ small, onLight }: { small?: boolean; onLight?: boolean }) {
  const height = small ? 24 : 28;
  return (
    <Image
      src={onLight ? "/reeload-logo-navy.png" : "/reeload-logo.png"}
      alt="Reeload"
      width={Math.round(height * ratio)}
      height={height}
      loading="eager"
      className="block h-auto max-w-full"
    />
  );
}
