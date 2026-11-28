import { JobDetailScreen } from "@/components/jobs/detail";

/** The entity id is in the query string: /jobs/view?id=<job id>. */
export default function Page() {
  return <JobDetailScreen />;
}
