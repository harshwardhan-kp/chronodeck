import type { Category, CategoryId } from "./types";

export const CATEGORIES: readonly Category[] = [
  { id: "meetings", label: "Meetings", color: "lavender" },
  { id: "work", label: "Work", color: "sky" },
  { id: "personal", label: "Personal", color: "mint" },
  { id: "reminders", label: "Reminders", color: "peach" },
];

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
