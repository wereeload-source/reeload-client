import { Clock, FolderClock, Link2, type LucideIcon } from "lucide-react";

export type SettingSpec = { key: string; label: string; min?: number; max?: number; unit?: string };

/** The settings page's cards and the limits each value may take. */
export const SETTING_GROUPS: { title: string; icon: LucideIcon; keys: SettingSpec[] }[] = [
  {
    title: "File retention",
    icon: FolderClock,
    keys: [
      { key: "raw_retention_days", label: "Raw files are deleted after", min: 1, max: 30, unit: "days" },
      { key: "edited_retention_days", label: "Edited reels are deleted after", min: 15, max: 20, unit: "days" },
    ],
  },
  {
    title: "Client download links",
    icon: Link2,
    keys: [
      { key: "share_link_days", label: "Links stay valid for", min: 1, max: 30, unit: "days" },
      { key: "share_include_raw", label: "Allow raw files in client links" },
    ],
  },
  {
    title: "Deadlines and alerts",
    icon: Clock,
    keys: [
      { key: "raw_due_hours", label: "Raw files due after the shoot", min: 1, max: 240, unit: "hours" },
      { key: "edited_due_days", label: "Edited reels due after the shoot", min: 1, max: 30, unit: "days" },
      { key: "unassigned_flag_hours", label: "Flag unassigned jobs starting within", min: 1, max: 720, unit: "hours" },
    ],
  },
];
