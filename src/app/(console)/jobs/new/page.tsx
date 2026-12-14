import { NewJobScreen } from "@/components/jobs/new";

// Only Admin and Sales get here: the console's SessionGate sends other roles home (lib/nav.ts mayOpenPath).
export default function Page() {
  return <NewJobScreen />;
}
