import { addDays, startOfWeek } from "@/lib/calendar/date";
import type { CalendarEvent, CategoryId, EventColor, EventStatus } from "./types";

type Seed = [dayOffset: number, hour: number, minute: number, durationMin: number,
  title: string, category: CategoryId, color: EventColor, status?: EventStatus];

const SEEDS: Seed[] = [
  [0, 9, 0, 45, "Weekly planning", "meetings", "lavender", "confirmed"],
  [0, 11, 0, 90, "Design review", "work", "sky"],
  [0, 14, 30, 60, "Gym", "personal", "mint"],
  [1, 10, 0, 60, "1:1 with Priya", "meetings", "pink", "confirmed"],
  [1, 13, 0, 120, "Deep work: calendar grid", "work", "sky"],
  [2, 8, 30, 30, "Pay electricity bill", "reminders", "peach"],
  [2, 9, 30, 60, "Standup + triage", "meetings", "lavender", "confirmed"],
  [2, 10, 0, 60, "Contributor call", "meetings", "pink"],
  [3, 12, 0, 60, "Lunch with Sam", "personal", "mint", "confirmed"],
  [3, 15, 0, 90, "Write MCP spec", "work", "sky"],
  [4, 9, 0, 60, "Sprint demo", "meetings", "lavender", "confirmed"],
  [4, 16, 0, 45, "Call mom", "personal", "pink"],
  [5, 10, 30, 120, "Farmers market", "personal", "mint"],
  [6, 18, 0, 30, "Plan next week", "reminders", "peach"],
];

/** Sample events spread across the week containing `today`. */
export function createSampleEvents(today: Date): CalendarEvent[] {
  const weekStart = startOfWeek(today);
  const createdAt = today.toISOString();
  return SEEDS.map(([day, hour, minute, duration, title, category, color, status], i) => {
    const start = addDays(weekStart, day);
    start.setHours(hour, minute, 0, 0);
    const end = new Date(start.getTime() + duration * 60_000);
    return {
      id: `sample-${i + 1}`,
      title,
      start: start.toISOString(),
      end: end.toISOString(),
      category,
      color,
      ...(status ? { status } : {}),
      createdAt,
      updatedAt: createdAt,
    };
  });
}
