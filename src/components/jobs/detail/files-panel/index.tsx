import { FileVideo } from "lucide-react";
import { DownloadFile } from "@/components/jobs/detail/actions";
import { Cell, DataTable, Row } from "@/components/shared/data-table";
import { Chip, Panel } from "@/components/ui";
import { fileSize } from "@/lib/format";
import type { UploadRow } from "@/lib/types";

/** Finished raw and edited uploads, each with a download button. */
export function FilesPanel({ files }: { files: UploadRow[] }) {
  return (
    <Panel title="Files" icon={FileVideo}>
      <DataTable
        label="Files"
        minWidth={560}
        isEmpty={!files.length}
        empty="No files uploaded yet."
        columns={[
          { label: "File" },
          { label: "Kind" },
          { label: "By" },
          { label: "Size", align: "end" },
          { label: "Download", hidden: true, align: "end" },
        ]}
      >
        {files.map((f) => (
          <Row key={f.id}>
            <Cell className="max-w-80 truncate font-mono text-[13px]">{f.file_name}</Cell>
            <Cell>
              <Chip tone={f.kind === "edited" ? "ok" : "neutral"}>{f.kind === "edited" ? "Edited" : "Raw"}</Chip>
            </Cell>
            <Cell>
              {f.uploaded_by_name}
              {f.on_behalf_of_name && <span className="text-mute"> for {f.on_behalf_of_name}</span>}
            </Cell>
            <Cell className="text-right font-mono">{fileSize(f.size_bytes)}</Cell>
            <Cell className="text-right">
              <DownloadFile id={f.id} />
            </Cell>
          </Row>
        ))}
      </DataTable>
    </Panel>
  );
}
