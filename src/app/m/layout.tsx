import { ReelmakerShell } from "@/components/layout/reelmaker-shell";

export default function ReelmakerLayout({ children }: { children: React.ReactNode }) {
  return <ReelmakerShell>{children}</ReelmakerShell>;
}
