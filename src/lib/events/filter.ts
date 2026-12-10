import type { CalendarEvent, CategoryId } from "./types";

export interface EventFilter {
  /** Only events that end after this time. */
  from?: Date;
  /** Only events that start before this time. */
  to?: Date;
  category?: CategoryId;
  /** Case-insensitive match on title and notes. */
  query?: string;
}

/** Pure filter shared by the UI and the listEvents action. Sorted by start. */
export function filterEvents(events: readonly CalendarEvent[], f: EventFilter = {}): CalendarEvent[] {
  const q = f.query?.trim().toLowerCase();
  return events
    .filter((e) => {
      if (f.category && e.category !== f.category) return false;
      if (f.from && new Date(e.end) <= f.from) return false;
      if (f.to && new Date(e.start) >= f.to) return false;
      if (q && !`${e.title} ${e.notes ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    })
    .sort((a, b) => a.start.localeCompare(b.start));
}
