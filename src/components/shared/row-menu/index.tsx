"use client";
import { Button, Dropdown, Label } from "@heroui/react";
import { Ellipsis } from "lucide-react";
import { useRouter } from "next/navigation";

export type RowAction = { id: string; label: string; href?: string; onAction?: () => void; danger?: boolean };

/** The "…" at the end of a table row. */
export function RowMenu({ label, actions }: { label: string; actions: (RowAction | false | null | undefined)[] }) {
  const router = useRouter();
  const items = actions.filter(Boolean) as RowAction[];
  if (!items.length) return null;
  return (
    <Dropdown>
      <Button isIconOnly variant="ghost" aria-label={label} className="size-8 min-w-8 text-mute">
        <Ellipsis aria-hidden className="size-4" />
      </Button>
      <Dropdown.Popover placement="bottom end" className="min-w-44">
        <Dropdown.Menu
          aria-label={label}
          onAction={(key) => {
            const action = items.find((a) => a.id === key);
            if (action?.href) router.push(action.href);
            else action?.onAction?.();
          }}
        >
          {items.map((a) => (
            <Dropdown.Item key={a.id} id={a.id} textValue={a.label} variant={a.danger ? "danger" : undefined}>
              <Label>{a.label}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
