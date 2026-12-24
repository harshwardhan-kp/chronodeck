/**
 * Event actions: the single entry point for reading and changing events.
 *
 * The UI calls these today. The planned agent panel and MCP server will
 * expose the same functions as tools, so keep them typed, validated,
 * async and free of UI concerns.
 */
import {
  CATEGORY_IDS,
  EVENT_COLORS,
  EVENT_STATUSES,
  eventStore,
  filterEvents,
  getCategory,
  type CalendarEvent,
  type CategoryId,
  type EventStore,
  type NewEventInput,
} from "@/lib/events";

export class ActionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ActionError";
  }
}

export interface ListEventsInput {
  from?: string | Date;
  to?: string | Date;
  category?: CategoryId;
  query?: string;
}

function toDate(value: string | Date, field: string): Date {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) throw new ActionError(`${field} is not a valid date`);
  return d;
}

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `evt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Lists events, optionally within a time range, category or search query. */
export async function listEvents(input: ListEventsInput = {}, store: EventStore = eventStore): Promise<CalendarEvent[]> {
  return filterEvents(store.getAll(), {
    from: input.from ? toDate(input.from, "from") : undefined,
    to: input.to ? toDate(input.to, "to") : undefined,
    category: input.category,
    query: input.query,
  });
}

/** Validates the input and adds a new event. */
export async function createEvent(input: NewEventInput, store: EventStore = eventStore): Promise<CalendarEvent> {
  const title = input.title?.trim();
  if (!title) throw new ActionError("title is required");
  const start = toDate(input.start, "start");
  const end = toDate(input.end, "end");
  if (end <= start) throw new ActionError("end must be after start");

  const category = input.category ?? "work";
  if (!CATEGORY_IDS.includes(category)) throw new ActionError(`unknown category "${category}"`);
  const color = input.color ?? getCategory(category).color;
  if (!EVENT_COLORS.includes(color)) throw new ActionError(`unknown color "${color}"`);
  if (input.status && !EVENT_STATUSES.includes(input.status))
    throw new ActionError(`unknown status "${input.status}"`);

  const now = new Date().toISOString();
  const event: CalendarEvent = {
    id: newId(),
    title,
    start: start.toISOString(),
    end: end.toISOString(),
    category,
    color,
    ...(input.status ? { status: input.status } : {}),
    ...(input.notes?.trim() ? { notes: input.notes.trim() } : {}),
    createdAt: now,
    updatedAt: now,
  };
  store.replaceAll([...store.getAll(), event]);
  return event;
}

/** Returns a single event by id. */
export async function getEvent(id: string, store: EventStore = eventStore): Promise<CalendarEvent> {
  if (!id?.trim()) throw new ActionError("id is required");
  const event = store.getAll().find((e) => e.id === id);
  if (!event) throw new ActionError(`no event with id "${id}"`);
  return event;
}

/** Removes an event by id. */
export async function deleteEvent(id: string, store: EventStore = eventStore): Promise<void> {
  const events = store.getAll();
  if (!events.some((e) => e.id === id)) throw new ActionError(`no event with id "${id}"`);
  store.replaceAll(events.filter((e) => e.id !== id));
}
