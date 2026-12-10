import { CalendarDays, KanbanSquare, Settings, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Shown as a small "Soon" badge until the feature lands. */
  comingSoon?: boolean;
}

/** Sidebar navigation. Add an entry here when a new top-level page lands. */
export const NAV_ITEMS: NavItem[] = [
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/board", label: "Board", icon: KanbanSquare, comingSoon: true },
  { href: "/settings", label: "Settings", icon: Settings },
];
