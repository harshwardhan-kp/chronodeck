export const CALENDAR_VIEWS = ["day", "week", "month"] as const;
export type CalendarViewMode = (typeof CALENDAR_VIEWS)[number];

/** Pixel height of one hour in the day and week time grids. */
export const HOUR_HEIGHT = 64;
