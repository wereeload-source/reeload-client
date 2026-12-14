import {
  CalendarCheck,
  CalendarDays,
  Clapperboard,
  Clock,
  Files,
  LayoutGrid,
  type LucideIcon,
  MessageSquare,
  Settings,
  UserCog,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import type { NavKey } from "@/lib/nav";

export const NAV_ICON: Record<NavKey, LucideIcon> = {
  dashboard: LayoutGrid,
  jobs: CalendarCheck,
  calendar: CalendarDays,
  assign: UserPlus,
  payments: Wallet,
  review: Files,
  team: Clapperboard,
  availability: Clock,
  contacts: MessageSquare,
  clients: Users,
  users: UserCog,
  settings: Settings,
};
