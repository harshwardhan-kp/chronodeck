export const EVENT_COLORS = ["lavender", "sky", "mint", "peach", "pink"] as const;
export type EventColor = (typeof EVENT_COLORS)[number];

export const EVENT_STATUSES = ["confirmed", "tentative"] as const;
export type EventStatus = (typeof EVENT_STATUSES)[number];

export const CATEGORY_IDS = ["meetings", "work", "personal", "reminders"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  id: CategoryId;
  label: string;
  /** Color used for new events in this category when none is chosen. */
  color: EventColor;
}

/** A calendar event. Dates are ISO 8601 strings so events serialize cleanly. */
export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  category: CategoryId;
  color: EventColor;
  status?: EventStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/** What a caller (UI, agent or MCP tool) supplies to create an event. */
export interface NewEventInput {
  title: string;
  start: string | Date;
  end: string | Date;
  category?: CategoryId;
  color?: EventColor;
  status?: EventStatus;
  notes?: string;
}
