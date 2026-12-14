import { EditJobScreen } from "@/components/jobs/edit";

/** The entity id is in the query string: /jobs/edit?id=<job id>. */
export default function Page() {
  return <EditJobScreen />;
}
