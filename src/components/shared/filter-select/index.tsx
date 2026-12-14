"use client";
import { Button, Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";
import { useUrlParams } from "@/hooks/shared/url-state/use-url-params";

/** A "City: All" style filter. The first option is the default and leaves the URL clean. */
export function FilterSelect({
  label,
  param,
  value,
  options,
}: {
  label: string;
  param: string;
  value: string;
  options: { id: string; label: string }[];
}) {
  const { set } = useUrlParams();
  const chosen = options.find((o) => o.id === value) ?? options[0];
  return (
    <Dropdown>
      <Button variant="outline" className="h-9 gap-1.5 bg-surface-default px-3 text-[13px] font-medium">
        <span className="text-mute">{label}:</span>
        <span className="max-w-40 truncate">{chosen?.label}</span>
        <ChevronDown aria-hidden className="size-3.5 text-mute" />
      </Button>
      <Dropdown.Popover placement="bottom end" className="max-h-72 min-w-44 overflow-y-auto">
        <Dropdown.Menu
          aria-label={label}
          selectionMode="single"
          selectedKeys={chosen ? [chosen.id] : []}
          onAction={(key) => set({ [param]: key === options[0]?.id ? "" : String(key) })}
        >
          {options.map((o) => (
            <Dropdown.Item key={o.id} id={o.id} textValue={o.label}>
              <Dropdown.ItemIndicator />
              <Label>{o.label}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
