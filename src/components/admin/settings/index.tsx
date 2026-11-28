"use client";
import { Loaded } from "@/components/shared/loaded";
import { PageBar } from "@/components/shared/page-bar";
import { useSettings } from "@/hooks/admin/settings/use-settings";
import { SETTING_GROUPS } from "@/lib/admin/settings-groups";
import { SettingsGroup } from "./group";

export function SettingsScreen() {
  const settings = useSettings();
  return (
    <>
      <PageBar title="Settings" note="Each change is saved on its own and recorded in the audit log." />
      <Loaded query={settings}>
        {(list) => (
          <div className="grid max-w-2xl gap-4">
            {SETTING_GROUPS.map((g) => (
              <SettingsGroup key={g.title} {...g} settings={list} />
            ))}
          </div>
        )}
      </Loaded>
    </>
  );
}
