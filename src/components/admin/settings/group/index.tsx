import type { LucideIcon } from "lucide-react";
import { SettingField } from "@/components/admin/settings/setting-field";
import { Panel } from "@/components/ui";
import type { SettingSpec } from "@/lib/admin/settings-groups";
import type { Setting } from "@/lib/types";

/** One card of settings; keys the API did not return are left out. */
export function SettingsGroup({
  title,
  icon,
  keys,
  settings,
}: {
  title: string;
  icon: LucideIcon;
  keys: SettingSpec[];
  settings: Setting[];
}) {
  return (
    <Panel title={title} icon={icon}>
      <div className="grid gap-4">
        {keys.map((k) => {
          const v = settings.find((s) => s.key === k.key)?.value;
          return v === undefined ? null : (
            <SettingField key={k.key} name={k.key} label={k.label} value={v} min={k.min} max={k.max} unit={k.unit} />
          );
        })}
      </div>
    </Panel>
  );
}
