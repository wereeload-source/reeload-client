import { Table } from "@heroui/react";
import { Empty } from "@/components/ui";

export type Column = { label: React.ReactNode; align?: "start" | "end"; hidden?: boolean };

/**
 * HeroUI Table as the design draws it: uppercase grey headers, thin row lines, sideways scroll on
 * narrow screens. `framed` gives a list that is not inside a card its own border.
 * The first column is the row header for screen readers.
 */
export function DataTable({
  label,
  columns,
  children,
  minWidth = 520,
  empty,
  isEmpty,
  framed,
}: {
  label: string;
  columns: Column[];
  children: React.ReactNode;
  minWidth?: number;
  empty?: React.ReactNode;
  isEmpty?: boolean;
  framed?: boolean;
}) {
  const frame = framed ? "overflow-hidden rounded-lg border border-line bg-paper" : "";
  if (isEmpty)
    return (
      <div className={frame}>
        <Empty>{empty ?? "Nothing here yet."}</Empty>
      </div>
    );
  return (
    <Table variant="secondary" className={`bg-transparent p-0 ${frame}`}>
      <Table.ScrollContainer>
        <Table.Content aria-label={label} style={{ minWidth }}>
          <Table.Header>
            {columns.map((c, i) => (
              <Table.Column
                // biome-ignore lint/suspicious/noArrayIndexKey: the columns are a fixed, ordered list with no ids
                key={i}
                isRowHeader={i === 0}
                className={c.align === "end" ? "text-right" : ""}
              >
                {c.hidden ? <span className="sr-only">{c.label}</span> : c.label}
              </Table.Column>
            ))}
          </Table.Header>
          <Table.Body>{children}</Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}

export const Row = Table.Row;
export const Cell = Table.Cell;
