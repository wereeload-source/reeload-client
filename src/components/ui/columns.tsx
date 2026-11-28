/** The flex share of each column size; columns wrap under each other on narrow screens. */
const SIZE = {
  main: "flex-[2_1_520px]",
  side: "flex-[1_1_320px] max-w-[400px] min-w-[280px]",
  narrow: "flex-[1_1_320px]",
  half: "flex-[1_1_420px]",
  third: "flex-[1_1_300px]",
} as const;

export type ColumnSize = keyof typeof SIZE;

/** Cards side by side. Put `Column`s inside, or Panels with `className={colSize(...)}`. */
export function Columns({ children, align = "stretch" }: { children: React.ReactNode; align?: "stretch" | "start" }) {
  return <div className={`flex flex-wrap gap-4 ${align === "start" ? "items-start" : "items-stretch"}`}>{children}</div>;
}

/** A column of stacked cards inside `Columns`. */
export function Column({
  size,
  children,
  label,
  as: Tag = "section",
}: {
  size: ColumnSize;
  children: React.ReactNode;
  label?: string;
  as?: "section" | "aside" | "div";
}) {
  return (
    <Tag aria-label={label} className={`flex min-w-0 flex-col gap-4 ${SIZE[size]}`}>
      {children}
    </Tag>
  );
}

/** The flex share for a single Panel placed straight inside `Columns`. */
export const colSize = (size: ColumnSize) => SIZE[size];
